import sys
import json
import re
import string
from pathlib import Path

# Importa PyPDF2 apenas se necessário
try:
    from PyPDF2 import PdfReader
except ImportError:
    PdfReader = None

HEADERS_TO_REMOVE = [
    "from:", "to:", "cc:", "bcc:", "subject:",
    "date:", "message-id:", "received:",
    "content-type:", "content-transfer-encoding:", "mime-version:"
]

def remove_email_headers(text: str) -> str:
    lines = text.splitlines()
    filtered = []
    for line in lines:
        if any(line.lower().startswith(h) for h in HEADERS_TO_REMOVE):
            continue
        filtered.append(line)
    return "\n".join(filtered)

def extract_text(file_path: str) -> str:
    path = Path(file_path)
    if not path.exists():
        raise FileNotFoundError(f"Arquivo não encontrado: {file_path}")

    if path.suffix.lower() == ".txt":
        with open(file_path, "r", encoding="utf-8") as f:
            return f.read()
    elif path.suffix.lower() == ".pdf":
        if PdfReader is None:
            raise ImportError("PyPDF2 não está instalado. Instale com `pip install PyPDF2`")
        text = ""
        reader = PdfReader(file_path)
        for page in reader.pages:
            text += page.extract_text() + "\n"
        return text
    else:
        raise ValueError("Formato de arquivo não suportado. Use .txt ou .pdf")

# lê do stdin
data = json.loads(sys.stdin.read())

text = data.get("text", "")
file_path = data.get("file_path")

# se veio arquivo, lê o conteúdo
if file_path:
    text = extract_text(file_path)

text = remove_email_headers(text)

# Pré-processamento
clean_text = text.lower()
clean_text = re.sub(r"http\S+|www\S+|https\S+", "", clean_text)
clean_text = re.sub(r"\S+@\S+", "", clean_text)
clean_text = re.sub(r"\d+", "", clean_text)
clean_text = re.sub(r"este email.*confidencial.*", "", clean_text, flags=re.IGNORECASE)
clean_text = re.sub(r"por favor.*não responda.*", "", clean_text, flags=re.IGNORECASE)
clean_text = clean_text.translate(str.maketrans("", "", string.punctuation))
clean_text = re.sub(r"\s+", " ", clean_text).strip()

# retorna JSON para o Node
print(json.dumps({"clean_text": clean_text}))
