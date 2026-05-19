import os

# 1. Dados para o relatório
usuario = {"nome": "Samuel", "idade": 21}

# 2. Vamos salvar o arquivo direto na pasta principal (onde está seu projeto1.py)
# Isso pula qualquer erro de pasta travada!
caminho_arquivo = "relatorio_final_samuel.txt"

# 3. Escrita (com o comando .write correto)
with open(caminho_arquivo, "w", encoding="utf-8") as arquivo:
    arquivo.write(f"--- RELATORIO DE IA ---\n")
    arquivo.write(f"Usuario: {usuario['nome']}\n")
    arquivo.write("Status: Fase 2 concluida com sucesso!")

# 4. Leitura para confirmar que funcionou
with open(caminho_arquivo, "r", encoding="utf-8") as arquivo:
    print("✅ ARQUIVO CRIADO COM SUCESSO!")
    print("----------------------------")
    print(arquivo.read())


    