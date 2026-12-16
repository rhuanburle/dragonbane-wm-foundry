# Dragonbane West Marches — Mesa (módulo do Foundry VTT)

Módulo para o mestre da campanha **Dragonbane West Marches** jogar no **próprio Foundry**.

- As **fichas dos heróis vêm do hub**. A ficha oficial mora lá; no Foundry fica uma cópia que se atualiza sozinha.
- **PV e PD voltam para o hub**: dano no token ou na ficha do Foundry vale na ficha oficial.
- O **mapa da região** é o mesmo de todos os mestres. O que você carimbar aqui aparece no hub, no Foundry dos outros mestres e no Owlbear.
- **Pôr na cena**: os heróis da missão e os inimigos que você montou na **Mesa do Mestre** do hub viram tokens com um clique.
- **Bestiário**: os monstros e PNJs do seu mundo vão para a Mesa do Mestre do hub, com PV, armadura e a tabela de ataques.

> Joga no Owlbear Rodeo? Veja a [extensão do Owlbear](https://github.com/rhuanburle/dragonbane-wm-owlbear).

---

## Antes de começar

| Você precisa de | Observação |
|---|---|
| Foundry VTT **v12, v13 ou v14** | Testado no v14. |
| Sistema **Dragonbane** instalado no mundo | Qualquer versão a partir da 3.0. |
| Conta de **mestre** no hub | <https://dragonbane-west-marches.web.app> |
| Uma **missão confirmada** sua no hub | É dela que vêm os heróis da mesa. |

Os jogadores **não** instalam nada. Só o mestre.

---

## Instalação (uma vez)

1. No Foundry, na tela inicial, abra **Módulos complementares → Instalar módulo**.
2. No campo **URL do manifesto** (embaixo), cole:

   ```
   https://dragonbane-west-marches.web.app/foundry/module.json
   ```

3. Clique em **Instalar**.
4. Abra o seu mundo de Dragonbane e ative o módulo em **Configurações → Gerenciar módulos → Dragonbane West Marches — Mesa**.

Quando sair uma versão nova, o Foundry oferece a atualização na lista de módulos, como qualquer outro módulo.

---

## Conectar com o hub

1. No hub, abra o **Perfil** e procure o cartão **"Sua mesa no VTT"**.
2. Clique para **gerar a chave**. Ela aparece **uma vez só**; copie na hora. Se perder, gere outra (a antiga deixa de valer).
3. No Foundry, digite **`/wm`** no chat, aperte **Shift+M**, clique no **dragão** na barra da esquerda (grupo dos Tokens) ou no botão **West Marches** no topo da aba **Atores**.
4. Cole a chave e clique em **Conectar**. Deve aparecer "Conectado como *seu nome*".

A chave fica guardada **só neste navegador**, nunca no mundo, que os jogadores também leem. Em outro computador, cole de novo.

---

## Jogar uma missão

1. Na janela do `/wm`, escolha a **missão** da sessão.
2. Em alguns segundos os heróis confirmados aparecem na pasta **"West Marches"** da aba Atores, com a ficha completa: idade, atributos, PV, PD, perícias, habilidades, magias, equipamento, dinheiro e condições.
3. Excluir o ator de um herói tira ele **desta missão** (não volta sozinho); a janela do `/wm` lista os excluídos com **trazer de volta**.
4. **Dê a posse do ator ao jogador** (clique direito no ator → Configurar posse) se ele for mexer no próprio token.
5. Jogue normalmente. Os testes rolam no Foundry, como sempre.

### O que vai e o que volta

| Mudou… | Onde vale |
|---|---|
| PV ou PD no Foundry (token ou ficha) | Vai para o hub na hora. |
| Qualquer coisa na ficha do hub (PV, PD, condições, itens, dinheiro, perícias) | Chega ao Foundry em poucos segundos. |
| Itens, condições, dinheiro ou perícias **no Foundry** | **Não volta.** É sobrescrito na próxima atualização do hub. |

Por isso a regra da mesa é: **mexa na ficha pelo hub**. A ficha do hub fica aberta durante o jogo (o jogador marca condições, consome itens, equipa). O Foundry é o lugar da rolagem e do token.

Herói caído, ou cuja ficha ainda não passou para o hub, aparece na mesa mas não aceita PV/PD pelo Foundry. O módulo avisa e devolve o valor do hub. Ajuste pelo hub.

---

## Pôr na cena (tokens com um clique)

1. No hub, abra a **Mesa do Mestre** da missão (menu **Mesa** ou a página da missão) e monte os inimigos na aba **Inimigos**. A Mesa manda a lista ao Foundry sozinha, em poucos segundos.
2. No Foundry, abra a cena do combate.
3. Na janela do `/wm`, parte **Missão**, clique em **Pôr na cena**. Os heróis e os inimigos aparecem no meio da tela: heróis numa fileira, inimigos na de baixo.

- **Heróis** entram ligados ao ator da pasta "West Marches": dano no token volta para o hub, como sempre. A arte é o recorte redondo da Mesa.
- **Inimigos** usam o ator **do seu mundo** com o mesmo nome da criatura (sem diferenciar acento nem maiúscula; "Orc 2" usa o ator "Orc"), com a arte, o tamanho e a tabela de ataques que você montou. **Deixe os seus monstros no mundo**, com o nome em português igual ao da Mesa.
- Se o mundo não tem a criatura, ela entra **só com nome e imagem** na pasta **"West Marches — Inimigos"**. O resto (PV, armadura, ataques), se quiser, preencha à mão.
- Cada token leva o nome da Mesa ("Orc 1", "Orc 2"), para você saber quem é quem.
- Chegou reforço? Adicione na Mesa e clique de novo: só entra quem ainda não está na cena.
- É **só ida** para os inimigos: o dano neles no Foundry não volta para a Mesa.
- Herói que ainda não chegou do hub (ou que você excluiu desta mesa) fica de fora, com um aviso.

**Recorte da arte:** se o token cortou a cabeça, clique em **token** no cartão do herói ou do inimigo, na Mesa do hub, e ajuste. Vale para os próximos tokens dessa arte.

---

## Bestiário

Na janela do `/wm`, **Enviar … monstro(s) e PNJ(s) ao hub** manda os monstros e PNJs do seu mundo (os traduzidos) para a aba Inimigos da Mesa do Mestre, de todos os mestres, com PV, armadura, Ferocidade, perícias e a tabela de ataques. Mandar de novo atualiza pelo nome. Inimigo já posto na Mesa guarda a ficha antiga: tire e ponha de novo.

---

## Mapa da região

1. Na janela do `/wm`, marque **"Ter o mapa da região neste mundo"**.
2. O módulo cria a cena **"Mapa da região (West Marches)"** com todos os carimbos do hub. Clique em **Abrir a cena**.
3. Para carimbar: escolha uma peça em **Terreno**, **Caminhos** ou **Marcos** e clique no hex da cena.
   - **⟲ ⟳** giram a peça (estradas e rios).
   - **Rótulo**: escreva o nome do lugar e clique no hex.
   - **Borracha**: clique no hex para apagar o carimbo de cima.
   - **Esc** ou **Soltar** desarmam a ferramenta.
4. O que você carimbar ou apagar vale **para todos os mestres**, no hub e nos outros VTTs.

Os carimbos vêm **travados**, para não serem arrastados sem querer. Apagar um carimbo pelo Foundry (destravar + Delete) também apaga no hub. Mas apagar **muitos de uma vez** (por exemplo, limpar todos os tiles) **não** apaga nada no hub: os carimbos voltam no ciclo seguinte. É uma proteção para o mapa de todos.

---

## Perguntas frequentes

**Os heróis não aparecem.**
Confira se a missão está **confirmada** no hub e se você escolheu a missão certa no `/wm`. Abra o console (F12) e procure mensagens começando com `dragonbane-wm-mesa`.

**Apareceram perícias repetidas.**
O módulo casa as perícias pelo **nome em português** (como no hub). Num mundo com o sistema em outro idioma, ele cria as perícias em português ao lado das que o sistema já pôs. Use o mundo em português.

**"Não achei … neste mundo".**
Ancestralidade, profissão ou item que não existe no seu mundo nem nos compêndios do sistema. O resto da ficha entra normalmente; o item entra como item comum, com o nome e o valor do hub.

**O inimigo entrou só com nome e imagem, mas eu tenho o monstro no mundo.**
O nome do ator precisa ser igual ao da criatura na Mesa (acento e maiúscula não importam). Renomeie o ator, apague o token e o ator da pasta "West Marches — Inimigos" e clique em **Pôr na cena** de novo.

**Dois mestres no mesmo mundo?**
Funciona. Só o **mestre ativo** (o primeiro logado) traz as fichas e desenha o mapa. Qualquer mestre com a chave pode carimbar.

**Perdi ou vazou a chave.**
Gere outra no Perfil do hub. A antiga para de funcionar na hora.

---

## Código

`src/` é o código-fonte do módulo e `scripts/main.js` é o módulo pronto (sem minificar, para dar para ler no F12). O empacotamento roda junto com o hub, que reaproveita a paleta e a geometria do mapa. Problemas e sugestões: abra uma *issue* aqui.
