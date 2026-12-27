# Gerar o instalador Windows pelo GitHub Actions

O GitHub compila o projeto em um runner Windows x64. Você pode iniciar o processo e baixar o instalador usando seu navegador no Ubuntu.

## 1. Personalize a loja

No [arquivo de marca](../src/config/brand.js), troque o valor de `storeName` pelo nome da ótica. Para personalizar a paleta, ajuste as três cores `brand.primary*` em [tailwind.config.js](../tailwind.config.js).

O nome da janela e do instalador vêm do [arquivo de configuração do Tauri](../src-tauri/tauri.conf.json). O ícone usado na interface e como origem do pacote fica em `src/assets/oculos.png`. Se substituir o desenho, use um PNG quadrado e gere os ícones nativos com `npx --no-install tauri icon src/assets/oculos.png`. Mantenha o `identifier` da instalação estável para não mudar a localização do banco de um cliente existente.

## 2. Gere e baixe o instalador

1. Confirme que o [workflow](../.github/workflows/build-windows.yml) está na branch padrão do repositório para habilitar a execução manual.
2. Faça commit e push da versão que quer empacotar. No GitHub, abra **Actions → Build Windows → Run workflow**.
3. Selecione a branch da loja e clique em **Run workflow**. Aguarde a conclusão com sucesso.
4. Abra a execução e baixe **otica-windows-x64** em **Artifacts**. Extraia o ZIP e use o arquivo `*-setup.exe`.

O mesmo workflow valida o empacotamento em pull requests para a `main`. O instalador fica disponível como artefato apenas nas execuções manuais e expira após 7 dias. Em repositório público, pessoas autenticadas com acesso de leitura podem baixar artefatos. Use um repositório privado para gerar pacotes com a marca de clientes. O fluxo gera o instalador sem assinatura Authenticode. Quando o WebView2 ainda precisa ser instalado, o modo padrão do Tauri pode precisar de internet. Para instalar em máquinas sem conexão, use o modo `offlineInstaller` do WebView2 e gere novamente o pacote.

## 3. Valide antes de entregar

- Em um Windows x64 de teste, instale usando uma conta de uso normal e abra pelo atalho.
- Cadastre um cliente e um atendimento com dados fictícios. Feche, abra de novo e confirme que ambos continuam na lista.
- Para uma instalação já vendida, preserve o instalador e faça backup verificável do SQLite antes de testar qualquer atualização. Esta base usa novo identificador e diretório próprio. O banco de uma instalação anterior requer uma migração validada antes de adotar o novo pacote.
