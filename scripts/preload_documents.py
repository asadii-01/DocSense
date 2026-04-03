"""
DocSense Pre-load Script
One-time script to ingest all demo PDF documents into vector stores.

Usage:
    python scripts/preload_documents.py
"""

import sys
from pathlib import Path

from src.config import settings
from src.ingestor import ingest_pdf, list_collections, get_or_create_collection

# Add project root to path
project_root = Path(__file__).parent.parent
sys.path.insert(0, str(project_root))

# Pre-loaded company documents
PRELOADED_DOCUMENTS = {
    "OpenAI": "openai-global-employee-and-contractor-privacy-policy.pdf",
    "Google": "google_terms_of_service_en-GB.pdf",
    "Apple": "apple-privacy-policy-en-ww.pdf",
    "Microsoft": "Microsoft Services Agreement.pdf",
    "Meta": "meta-code-of-conduct.pdf",
}


def preload_all():
    """Ingest all pre-loaded demo PDFs into vector stores."""
    issues = settings.validate()
    if issues:
        print("⚠️  Configuration issues found:")
        for issue in issues:
            print(f"  - {issue}")
        print("\nPlease fix these issues before pre-loading documents.")
        sys.exit(1)

    preloaded_dir = settings.PRELOADED_DIR
    print(f"📁 Looking for PDFs in: {preloaded_dir}")
    print(f"📦 Vector stores will be saved to: {settings.CHROMA_DB_DIR}")
    print()

    success_count = 0
    skip_count = 0
    fail_count = 0

    for company, filename in PRELOADED_DOCUMENTS.items():
        file_path = preloaded_dir / filename

        if not file_path.exists():
            print(f"⏭️  Skipping {company}: {filename} not found")
            skip_count += 1
            continue

        if company in list_collections():
            col = get_or_create_collection(company)
            if col.count() > 0:
                print(f"✅ {company}: Vector store already exists, skipping")
                skip_count += 1
                continue

        try:
            print(f"🔄 Processing {company}: {filename}...")
            ingest_pdf(file_path, company)
            print(f"✅ {company}: Successfully indexed!")
            success_count += 1
        except Exception as e:
            print(f"❌ {company}: Failed - {str(e)}")
            fail_count += 1

    print()
    print(
        f"📊 Results: {success_count} indexed, {skip_count} skipped, {fail_count} failed"
    )


if __name__ == "__main__":
    preload_all()
