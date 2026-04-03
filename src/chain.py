"""
DocSense Chain Module
Assembles the LangChain RAG pipeline: prompt → LLM → output parser.
"""

from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough, RunnableLambda
from langchain_classic.memory import ConversationBufferWindowMemory
from langchain_core.messages import messages_to_dict, messages_from_dict

from src.config import settings


def get_llm() -> ChatGroq:
    """Get the configured LLM instance."""
    return ChatGroq(
        model=settings.LLM_MODEL,
        groq_api_key=settings.GROQ_API_KEY,
        temperature=0.1,
        max_tokens=2048,
    )


def get_memory() -> ConversationBufferWindowMemory:
    """Create a new conversation memory instance."""
    return ConversationBufferWindowMemory(
        k=settings.MEMORY_WINDOW_SIZE,
        return_messages=True,
        memory_key="chat_history",
        output_key="answer",
    )


def build_prompt() -> ChatPromptTemplate:
    """Build the RAG chat prompt template."""
    return ChatPromptTemplate.from_messages(
        [
            ("system", settings.SYSTEM_PROMPT),
            MessagesPlaceholder(variable_name="chat_history"),
            (
                "human",
                """Here is the content you need to work with:

            <<<BEGIN CONTEXT>>>
            {context}
            <<<END CONTEXT>>>

            Chat History:
            {chat_history}

            Question: {question}
            Now perform the task as instructed above.""",
            ),
        ]
    )


def build_rag_chain(context_retriever_fn, memory: ConversationBufferWindowMemory):
    """
    Build the full RAG chain with retrieval, prompt, LLM, and memory.

    Args:
        context_retriever_fn: A callable that takes a question string and
            returns a formatted context string.
        memory: Conversation memory instance.

    Returns:
        Runnable chain that accepts a question and returns an answer.
    """
    llm = get_llm()
    prompt = build_prompt()
    output_parser = StrOutputParser()

    def get_chat_history(_):
        return memory.load_memory_variables({}).get("chat_history", [])

    chain = (
        {
            "context": RunnableLambda(context_retriever_fn),
            "question": RunnablePassthrough(),
            "chat_history": RunnableLambda(get_chat_history),
        }
        | prompt
        | llm
        | output_parser
    )

    return chain


def run_chain(
    chain,
    question: str,
    memory: ConversationBufferWindowMemory,
) -> str:
    """
    Run the RAG chain and update memory.

    Args:
        chain: The RAG chain.
        question: User's question.
        memory: Conversation memory to update.

    Returns:
        The LLM's answer string.
    """
    answer = chain.invoke(question)

    # Update memory
    memory.save_context(
        {"input": question},
        {"answer": answer},
    )

    return answer


def dump_memory_to_dict(memory: ConversationBufferWindowMemory) -> list[dict]:
    """Serialize the conversation memory."""
    return messages_to_dict(memory.chat_memory.messages)


def load_memory_from_dict(messages_dict: list[dict]) -> ConversationBufferWindowMemory:
    """Deserialize the conversation memory."""
    memory = get_memory()
    if messages_dict:
        messages = messages_from_dict(messages_dict)
        memory.chat_memory.messages = messages
    return memory
