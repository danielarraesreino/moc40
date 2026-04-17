import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { niche, goal } = await request.json();

    if (!niche || !goal) {
      return NextResponse.json(
        { error: 'Nicho e Objetivo são obrigatórios.' },
        { status: 400 }
      );
    }

    // Simulando tempo de processamento de uma LLM (2-3 segundos)
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // MOCK DO ROBÔ DECISOR
    // Lógica simples: vamos checar palavras-chave no nicho/goal para rotear
    const n = niche.toLowerCase();
    const g = goal.toLowerCase();

    let produto_id = "consultoria_padrao";
    let analise_rapida = "";
    let chamada_venda = "";
    let texto_botao = "Falar com Consultor MOC";

    if (n.includes('advoga') || n.includes('direito') || n.includes('escritório') || n.includes('jurídico')) {
      produto_id = "botjuridico";
      analise_rapida = `Notamos que escritórios de advocacia perdem até 40% do tempo fazendo triagem manual de clientes via WhatsApp. Seu objetivo de "${goal}" requer escalar o atendimento sem perder a qualidade técnica.`;
      chamada_venda = "O MOC LegalBot automatiza exatamente esse primeiro contato: entende a dor jurídica do cliente, qualifica o lead e joga direto na sua agenda.";
      texto_botao = "Ver Produto: LegalBot";

    } else if (n.includes('restaurante') || n.includes('comida') || n.includes('gastronomia') || n.includes('pizzaria') || n.includes('hamburgue') || n.includes('lanchonete')) {
      produto_id = "aleroprice";
      analise_rapida = `No setor de gastronomia onde margens são espremidas, o gargalo não é só vender, mas precificar direito. Vender muito com a ficha técnica errada é prejuízo certo. O seu desafio de "${goal}" passa por ter números na ponta do lápis.`;
      chamada_venda = "O AleroPrice SaaS é nosso sistema feito sob medida para seu nicho. Ele precifica os pratos e já cria um catálogo digital na hora.";
      texto_botao = "Ver Produto: AleroPrice";

    } else if (n.includes('ong') || n.includes('social') || n.includes('associação') || n.includes('terceiro setor')) {
      produto_id = "iphegresso";
      analise_rapida = `Entendemos que instituições do terceiro setor perdem dados vitais em idas ao campo pela falta de internet. Quando você busca "${goal}", não dá pra confiar no papel e caneta.`;
      chamada_venda = "Nossa tecnologia Offline-First funciona sem internet nenhuma, guardando os dados de campo (PouchDB) e sincronizando com a nuvem automaticamente quando o sinal volta.";
      texto_botao = "Ver Plataforma Social Tech";

    } else if (n.includes('b2b') || n.includes('vendas') || n.includes('leads') || n.includes('indústria')) {
      produto_id = "caminhos";
      analise_rapida = `O mercado B2B muitas vezes queima dinheiro com listas frias. O seu objetivo de "${goal}" precisa de uma mineração de dados cirúrgica nas suas regiões de foco.`;
      chamada_venda = "Nossas Automações OpenClaw extraem leads qualificados direto do mapa (OSM) e enriquecem os dados automaticamente usando inteligência artificial.";
      texto_botao = "Ver OpenClaw Agents";

    } else if (n.includes('curso') || n.includes('info') || n.includes('drop') || n.includes('marketing')) {
      produto_id = "gerador-video";
      analise_rapida = `A atenção é a maior das moedas hoje, e quem não faz criativos em vídeo é esmagado pelo algoritmo. Quando seu foco é "${goal}", você precisa de volume testado.`;
      chamada_venda = "Aumente sua escala com o nosso Gerador de Vídeos IA. Ele cria vídeos a partir de roteiros em instantes.";
      texto_botao = "Ver Gerador de Vídeos IA";
      
    } else {
      produto_id = "consultoria_padrao";
      analise_rapida = `Avaliamos o cenário de "${niche}" e percebemos que o seu objetivo ("${goal}") exige um olhar não-genérico. O mais comum é pecar no básico bem feito do funil de vendas.`;
      chamada_venda = "Antes de te empurrar um software, precisamos fazer um Diagnóstico de 60 minutos online com você para mapear sua operação real.";
      texto_botao = "Marcar Diagnóstico 60min";
    }

    // Emulação da Resposta Estruturada da API GenAI
    const aiResponse = {
      analise_rapida,
      produto_id,
      chamada_venda,
      texto_botao
    };

    return NextResponse.json(aiResponse);

  } catch (error) {
    console.error('Erro na API de Diagnóstico:', error);
    return NextResponse.json(
      { error: 'Ocorreu um erro interno ao processar sua análise.' },
      { status: 500 }
    );
  }
}
