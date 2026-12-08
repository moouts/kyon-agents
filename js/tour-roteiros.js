// Kyon Agents · roteiros do tour guiado. Dado, não lógica: trocar um passo de lugar é editar esta lista.
// Cada passo: alvo (valor de data-tour), titulo, frase (até 25 palavras), lado preferido do balão
// ('baixo' | 'cima' | 'direita' | 'esquerda'), ilu (arquivo em ilustracoes/, sem extensão) e, quando o passo mora
// em outra tela, tela. <perfil>Movel, se existir, substitui o roteiro abaixo de 768px. Abertura usa boas-vindas e conclusão usa concluido, salvo se o roteiro disser outra.
export const ROTEIROS = {
  clinica: {
    inicio: 'Dashboard Clínica.dc.html',
    abertura: { frase: 'Vou te mostrar seis lugares em menos\u00a0de\u00a0um\u00a0minuto.' },
    conclusao: { frase: 'Comece conectando o WhatsApp da clínica. Leva dois minutos e liga o agente de IA.', acao: 'Conectar o WhatsApp', href: 'WhatsApp.dc.html' },
    passos: [
      { alvo: 'clinica-seletor', ilu: 'clinica', titulo: 'Você está nesta clínica', frase: 'Tudo que você vê e faz vale para a clínica selecionada aqui.', lado: 'baixo' },
      { alvo: 'kpis', ilu: 'relatorios', titulo: 'O dia em quatro números', frase: 'Consultas de hoje, ocupação da agenda, pacientes sem resposta e o que está a receber.', lado: 'baixo' },
      { alvo: 'nav-whatsapp', ilu: 'whatsapp', titulo: 'Conecte o WhatsApp da clínica', frase: 'É o que liga o agente de IA. O número continua o mesmo, seus pacientes não precisam mudar nada.', lado: 'cima', trilho: { lado: 'direita' } },
      { alvo: 'nav-agenda', ilu: 'agenda', titulo: 'A agenda que confirma sozinha', frase: 'Lembrete automático, encaixe e lista de espera para o horário que furar.', lado: 'cima', trilho: { lado: 'direita' } },
      { alvo: 'menu', ilu: 'rede-neural', titulo: 'A rede neural e o resto, no menu', frase: 'Resumo do paciente, hipóteses e conduta por diretriz, como rascunho para você revisar. Fica no Menu, com as demais áreas.', lado: 'cima',
        trilho: { alvo: 'nav-ai', titulo: 'A rede neural durante a consulta', frase: 'Resumo do paciente, hipóteses, conduta por diretriz. Tudo chega como rascunho para você revisar.', lado: 'direita' } },
      { alvo: 'ajuda', ilu: 'busca', titulo: 'Qualquer dúvida, aqui', frase: 'Documentação, novidades e suporte. O tour fica aqui também.', lado: 'baixo' }
    ]
  },
  // clínica no telefone (<768): sem topo largo; a navegação é a barra de abas e o resto mora no Menu dela (data-tour="menu")
  clinicaMovel: {
    inicio: 'Dashboard Clínica.dc.html',
    abertura: { frase: 'Vou te mostrar dois lugares em menos\u00a0de\u00a0um\u00a0minuto.' },
    conclusao: { frase: 'Comece conectando o WhatsApp da clínica. Leva dois minutos e liga o agente de IA.', acao: 'Conectar o WhatsApp', href: 'WhatsApp.dc.html' },
    passos: [
      { alvo: 'kpis', ilu: 'relatorios', titulo: 'O dia em quatro números', frase: 'Consultas de hoje, ocupação da agenda, pacientes sem resposta e o que está a receber.', lado: 'baixo' },
      { alvo: 'menu', ilu: 'busca', titulo: 'Todo o resto, no menu', frase: 'Agenda e Conversas estão na barra; Rede Neural e as demais áreas da clínica ficam no Menu, a um toque.', lado: 'cima' }
    ]
  },
  // Kyon Agents: o gestor da carteira de policlínicas. Começa sozinho na primeira visita ao Gestor Dashboard (?tour=gestor refaz).
  gestor: {
    inicio: 'Gestor Dashboard.dc.html',
    abertura: { frase: 'Vou te mostrar como gerir a sua carteira de policlínicas em menos\u00a0de\u00a0um\u00a0minuto.' },
    conclusao: { frase: 'Adicione a próxima policlínica da sua carteira. São quatro passos: dados, slot, responsável e revisão.', acao: 'Nova policlínica', href: 'Policlínicas.dc.html?nova=1' },
    passos: [
      { alvo: 'contexto-ativo', ilu: 'clinica', titulo: 'Uma policlínica por vez', frase: 'O contexto ativo diz em qual clínica cada ação vale. Troque quando precisar, sem sair da tela.', lado: 'baixo' },
      { alvo: 'kpi-slots', ilu: 'slots', titulo: 'Cada slot habilita uma policlínica', frase: 'Aqui ficam os slots livres da carteira. Cada um já pode receber uma clínica nova.', lado: 'baixo' },
      { alvo: 'carteira', ilu: 'relatorios', titulo: 'Sua carteira de clientes', frase: 'Estado, médicos, consultas e receita estimada de cada policlínica. Ativar contexto leva você para dentro dela.', lado: 'cima' },
      { alvo: 'nav-usuarios', ilu: 'usuarios', titulo: 'Quem acessa o quê', frase: 'Por módulo e por policlínica: sem acesso, leitura, operação ou administração.', lado: 'cima', trilho: { lado: 'direita' } },
      { alvo: 'menu', ilu: 'agentes', titulo: 'O agente de IA e o resto, no menu', frase: 'Integrações de IA, WhatsApp, Chat da Equipe e as demais áreas da carteira ficam no Menu.', lado: 'cima',
        trilho: { alvo: 'nav-integracoes-ia', titulo: 'O agente de IA de cada clínica', frase: 'Conecte a chave do provedor por policlínica e acompanhe o uso. Os dados do paciente saem anonimizados.', lado: 'direita' } },
      { alvo: 'ajuda', ilu: 'busca', titulo: 'Qualquer dúvida, aqui', frase: 'Documentação, novidades e suporte. O tour fica aqui também.', lado: 'baixo' }
    ]
  },
  // gestor no telefone (<768): sem topo largo nem barra lateral; Clínicas, Slots e Agenda na barra de abas, o resto no Menu
  gestorMovel: {
    inicio: 'Gestor Dashboard.dc.html',
    abertura: { frase: 'Vou te mostrar quatro lugares em menos\u00a0de\u00a0um\u00a0minuto.' },
    conclusao: { frase: 'Adicione a próxima policlínica da sua carteira. São quatro passos: dados, slot, responsável e revisão.', acao: 'Nova policlínica', href: 'Policlínicas.dc.html?nova=1' },
    passos: [
      { alvo: 'contexto-ativo', ilu: 'clinica', titulo: 'Uma policlínica por vez', frase: 'O contexto ativo diz em qual clínica cada ação vale. Troque quando precisar.', lado: 'baixo' },
      { alvo: 'kpi-slots', ilu: 'slots', titulo: 'Cada slot habilita uma policlínica', frase: 'Aqui ficam os slots livres da carteira. Cada um já pode receber uma clínica nova.', lado: 'baixo' },
      { alvo: 'carteira', ilu: 'relatorios', titulo: 'Sua carteira de clientes', frase: 'Estado, médicos e receita de cada policlínica. Ativar contexto leva você para dentro dela.', lado: 'cima' },
      { alvo: 'menu', ilu: 'agentes', titulo: 'Todo o resto, no menu', frase: 'Clínicas, Slots e Agenda estão na barra; Usuários, Integrações de IA e WhatsApp ficam no Menu, a um toque.', lado: 'cima' }
    ]
  },
  paciente: {
    inicio: 'Paciente.dc.html',
    folha: true,
    abertura: { frase: 'São quatro passos rápidos para você achar tudo no seu celular.' },
    conclusao: { frase: 'Veja quando é a sua próxima consulta e confirme sua presença.', acao: 'Ver minha consulta', href: 'Paciente.dc.html?secao=consultas' },
    passos: [
      { alvo: 'aba-consultas', ilu: 'consultas', titulo: 'Suas consultas', frase: 'O que está marcado, com dia, hora e médico.', lado: 'cima', trilho: { alvo: 'nav-consultas', lado: 'direita' } },
      { alvo: 'aba-exames', ilu: 'exames', titulo: 'Seus exames', frase: 'Resultados e pedidos, assim que ficarem prontos.', lado: 'cima', trilho: { alvo: 'nav-exames', lado: 'direita' } },
      { alvo: 'aba-receitas', ilu: 'arquivos', titulo: 'Suas receitas', frase: 'Receita e atestado assinados, prontos para a farmácia.', lado: 'cima', trilho: { alvo: 'nav-prescricoes', lado: 'direita' } },
      { alvo: 'entrar-teleconsulta', ilu: 'conexao', titulo: 'Consulta online', frase: 'No horário, o botão de entrar aparece aqui.', lado: 'baixo' }
    ]
  },
  admin: {
    inicio: 'Painel Administrativo.dc.html',
    abertura: { titulo: 'Apresentação do painel', frase: 'Quatro passos, trinta segundos.' },
    conclusao: { frase: 'Abra a primeira conta da lista de atenção.', acao: 'Ver contas em atenção', href: 'Painel Administrativo.dc.html' },
    passos: [
      { alvo: 'painel-kpis', ilu: 'relatorios', titulo: 'A operação em números', frase: 'Contas ativas, receita recorrente, testes e inadimplência da plataforma.', lado: 'baixo' },
      { alvo: 'contas-atencao', ilu: 'triagem', titulo: 'Onde olhar primeiro', frase: 'Contas inadimplentes, testes expirando e integrações falhando, nesta ordem.', lado: 'cima' },
      { alvo: 'entrar-contexto', ilu: 'usuarios', titulo: 'Suporte dentro da conta, com registro em auditoria', frase: 'Você opera como a clínica. Cada ação fica registrada com o seu nome.', lado: 'esquerda' },
      { alvo: 'nav-agente', ilu: 'agentes', titulo: 'O agente que atende no site', frase: 'Regras, horário e o que ele pode responder para quem ainda não é cliente.', lado: 'cima', trilho: { lado: 'direita' } }
    ]
  }
};
