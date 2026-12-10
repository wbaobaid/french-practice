const writingQuestions = [
  {
    "prompt": "Je vous envoie un document qui présente les modifications ____________ au budget annuel. Nous discuterons de ces modifications demain, lors de notre réunion de gestion.",
    "choices": [
      {"text":"faites","english":"made (feminine plural)","correct":true},
      {"text":"faits","english":"made (masculine plural)","correct":false},
      {"text":"fait","english":"made (masculine singular)","correct":false},
      {"text":"faite","english":"made (feminine singular)","correct":false}
    ],
    "hint": "Find the noun that the blank describes. Is it masculine or feminine, singular or plural?",
    "explanation": "In « les modifications faites », faites is the past participle of faire used like an adjective. It agrees with modifications, which is feminine plural: “the changes made.”",
    "promptGlosses": "Je~I|vous~to you|envoie~am sending|un document~a document|qui~that|présente~sets out|les modifications~the changes|au budget annuel~to the annual budget|Nous~we|discuterons~will discuss|de ces modifications~these changes|demain~tomorrow|lors de~during|notre réunion de gestion~our management meeting"
  },
  {
    "prompt": "Les demandes de service augmentent chaque mois depuis un an. On aura bientôt besoin de plus d’employés pour ____________ ces demandes dans des délais raisonnables. Reasonable delay.",
    "speechReplacements": {" Reasonable delay.":""},
    "choices": [
      {"text":"répondre","english":"to answer / respond","correct":false},
      {"text":"répondre de","english":"to answer for","correct":false},
      {"text":"répondre à","english":"to respond to","correct":true},
      {"text":"répondre sur","english":"to respond on / about","correct":false}
    ],
    "hint": "Look at what is being responded to: a request, not a person or thing someone is responsible for.",
    "explanation": "Use répondre à for responding to a request, question, or person: « répondre à ces demandes ». Répondre de means “to be responsible for” or “to answer for.”",
    "promptGlosses": "Les demandes de service~service requests|augmentent~are increasing|chaque mois~every month|depuis un an~for the past year|On~we|aura bientôt besoin~will soon need|de plus d’employés~more employees|pour~in order to|ces demandes~these requests|dans des délais raisonnables~within a reasonable time"
  },
  {
    "prompt": "La semaine prochaine, nous visiterons la nouvelle base militaire du Canada. Nous vous demandons de ____________ d’appareils photo, de téléphones cellulaires ni de caméras vidéo. La Politique de sécurité nationale nous l’interdit formellement.",
    "choices": [
      {"text":"n’apporter pas","english":"to bring + misplaced pas","correct":false},
      {"text":"n’en apporter pas","english":"to bring any + misplaced pas","correct":false},
      {"text":"n’en n’apporter pas","english":"to bring any + doubled negation","correct":false},
      {"text":"ne pas apporter","english":"not to bring","correct":true}
    ],
    "hint": "After « nous vous demandons de », the action is in the infinitive. Where does the negation go?",
    "explanation": "Put ne pas together before a negative infinitive: « ne pas apporter ». With a conjugated verb, the two parts usually surround it instead.",
    "promptGlosses": "La semaine prochaine~next week|nous~we|visiterons~will visit|la nouvelle base militaire~the new military base|du Canada~of Canada|Nous~we|vous~you|demandons de~ask to|d’appareils photo~any cameras|de téléphones cellulaires~any cell phones|ni~nor|de caméras vidéo~any video cameras|La Politique de sécurité nationale~the National Security Policy|nous~us|l’interdit~prohibits it|formellement~strictly"
  },
  {
    "prompt": "Nous devons annuler la conférence annuelle prévue le mois prochain parce que nous sommes trop occupés. Les employés seront sûrement ____________ d’apprendre cette nouvelle.",
    "choices": [
      {"text":"désagréables","english":"unpleasant","correct":false},
      {"text":"mauvais","english":"bad","correct":false},
      {"text":"incontents","english":"dissatisfied / upset","correct":true},
      {"text":"malheureux","english":"unhappy","correct":true}
    ],
    "hint": "The blank describes how the employees feel about the news, not what kind of people they are.",
    "explanation": "Both malheureux (“unhappy”) and incontents (“dissatisfied” or “upset”) can describe the employees’ reaction. Use malheureux for unhappiness and incontents to emphasize dissatisfaction.",
    "promptGlosses": "Nous~we|devons~have to|annuler~cancel|la conférence annuelle~the annual conference|prévue~scheduled|le mois prochain~next month|parce que~because|nous~we|sommes~are|trop occupés~too busy|Les employés~the employees|seront~will be|sûrement~surely / probably|d’apprendre~to learn / hear|cette nouvelle~this news"
  },
  {
    "prompt": "Zoé s’occupera de traduire le rapport de recherche. Elle devrait avoir terminé jeudi. Elle nous tiendra au courant de la progression de la traduction, surtout si elle a besoin ____________ de temps.",
    "choices": [
      {"text":"pour plus","english":"for more","correct":false},
      {"text":"de plus","english":"of more (after avoir besoin)","correct":true},
      {"text":"en plus","english":"extra / in addition","correct":false},
      {"text":"plus","english":"more","correct":false}
    ],
    "hint": "Identify the preposition required by « avoir besoin » before a noun or quantity.",
    "explanation": "Avoir besoin de means “to need.” Here, the expression supplies the first de, and plus de temps means “more time”: « avoir besoin de plus de temps ».",
    "promptGlosses": "Zoé~Zoé (name)|s’occupera~will take care of|de traduire~translating|le rapport de recherche~the research report|Elle~she|devrait~should|avoir terminé~have finished|jeudi~Thursday|Elle~she|nous tiendra au courant~will keep us informed|de la progression~of the progress|de la traduction~of the translation|surtout~especially|si~if|elle~she|a besoin~needs|de temps~time"
  },
  {
    "prompt": "Nous allons emménager dans nos nouveaux bureaux le mois prochain. Si vous avez des préoccupations à ce sujet, n’hésitez surtout pas à venir me voir ____________ en parler.",
    "choices": [
      {"text":"leur","english":"to them / their","correct":false},
      {"text":"d’","english":"of / to (before a vowel)","correct":false},
      {"text":"pour","english":"to / in order to","correct":true},
      {"text":"par","english":"by / through","correct":false}
    ],
    "hint": "Ask why they should come see you. The blank introduces the purpose of the visit.",
    "explanation": "Use pour + infinitive to express purpose. « Venir me voir pour en parler » means “come see me to talk about it.”",
    "promptGlosses": "Nous~we|allons emménager~are going to move in|dans nos nouveaux bureaux~into our new offices|le mois prochain~next month|Si~if|vous~you|avez~have|des préoccupations~concerns|à ce sujet~about this|n’hésitez surtout pas~please don’t hesitate|à venir~to come|me voir~see me|en parler~talk about it"
  },
  {
    "prompt": "Des travaux d’entretien électrique seront effectués dans la nuit du 22 au 23 mars. Les ascenseurs ne fonctionneront pas avant 8 h ____________ matin du 23 mars.",
    "choices": [
      {"text":"du","english":"of the (de + le)","correct":true},
      {"text":"le","english":"the (masculine)","correct":false},
      {"text":"de","english":"of / from","correct":false},
      {"text":"à","english":"at / to","correct":false}
    ],
    "hint": "A clock time is followed by « matin ». Look for the contraction of de + le.",
    "explanation": "Use « du matin » after a clock time to specify a.m. Du combines de and le: « 8 h du matin » means “8 a.m.”",
    "promptGlosses": "Des travaux d’entretien électrique~electrical maintenance work|seront effectués~will be carried out|dans la nuit~overnight|du 22 au 23 mars~from March 22 to 23|Les ascenseurs~the elevators|ne fonctionneront pas~will not work|avant~before|8 h~8 o’clock|matin~morning|du 23 mars~on March 23"
  },
  {
    "prompt": "Est-ce que tu as reçu la brochure Guide d’intervention en cas d’urgence? Si tu ne l’as pas, dis-le-moi et je ____________ remettrai un exemplaire.",
    "choices": [
      {"text":"te la","english":"it (feminine), to you","correct":false},
      {"text":"te le","english":"it (masculine), to you","correct":false},
      {"text":"t’y","english":"you + there / to it","correct":false},
      {"text":"t’en","english":"some / of it, to you","correct":true}
    ],
    "hint": "The sentence still says « un exemplaire ». Which pronoun goes with a quantity and means “of it”?",
    "explanation": "En stands for « de la brochure » while « un exemplaire » specifies how many. « Je t’en remettrai un exemplaire » means “I’ll give you a copy of it.” Te le would replace a definite masculine direct object, so it cannot also leave « un exemplaire » in place.",
    "promptGlosses": "Est-ce que~question marker|tu~you|as reçu~received|la brochure~the brochure|Guide d’intervention en cas d’urgence~Emergency Response Guide|Si~if|tu~you|ne l’as pas~don’t have it|dis-le-moi~tell me|et~and|je~I|remettrai~will give / hand over|un exemplaire~a copy"
  },
  {
    "prompt": "Je viens tout juste de lire le courriel de notre client de Whitehorse. Est-ce que tu as ____________ répondre à sa question? Sinon, je vais lui écrire immédiatement.",
    "choices": [
      {"text":"pu","english":"been able to (past participle)","correct":true},
      {"text":"peux","english":"can (present)","correct":false},
      {"text":"pouvu","english":"not a standard form of pouvoir","correct":false},
      {"text":"pouvais","english":"could / was able to (imperfect)","correct":false}
    ],
    "hint": "« Tu as » already supplies the auxiliary. Look for a past participle, not another conjugated verb.",
    "explanation": "Pu is the past participle of pouvoir. Use « avoir + pu + infinitive » to say someone was able to do something: « tu as pu répondre ».",
    "promptGlosses": "Je~I|viens tout juste de~have just|lire~read|le courriel~the email|de notre client~from our client|de Whitehorse~from Whitehorse|Est-ce que~question marker|tu as~have you (past tense auxiliary)|répondre~to answer / respond|à sa question~to their question|Sinon~if not|je~I|vais~am going to|lui écrire~write to them|immédiatement~immediately"
  },
  {
    "prompt": "La bibliothèque de notre organisation contient plusieurs livres sur le leadership. Je vous invite ____________ à les consulter si vous souhaitez en apprendre plus sur ce sujet.",
    "choices": [
      {"text":"et","english":"and","correct":false},
      {"text":"donc","english":"so / therefore","correct":true},
      {"text":"soit","english":"either / or","correct":false},
      {"text":"comme","english":"as / like","correct":false}
    ],
    "hint": "The second sentence follows logically from the first. Look for “so” or “therefore.”",
    "explanation": "Donc introduces a consequence: the library has books on leadership, so the writer invites you to consult them. Et means “and” and has nothing parallel to join in « je vous invite ___ à les consulter ».",
    "promptGlosses": "La bibliothèque~the library|de notre organisation~of our organization|contient~contains|plusieurs livres~several books|sur le leadership~on leadership|Je~I|vous invite~invite you|à les consulter~to consult them|si~if|vous~you|souhaitez~wish / would like|en apprendre plus~to learn more|sur ce sujet~about this topic"
  },
  {
    "prompt": "Ma collègue Catherine et moi avons décidé de créer un club de lecture. Les membres du club vont se ____________ le premier mercredi du mois, à midi. Si cette activité vous intéresse, veuillez répondre à ce courriel.",
    "choices": [
      {"text":"rencontre","english":"meet(s) (present) / meeting (noun)","correct":false},
      {"text":"rencontré","english":"met (past participle)","correct":false},
      {"text":"rencontrer","english":"to meet (infinitive)","correct":true},
      {"text":"rencontrent","english":"meet (third-person plural)","correct":false}
    ],
    "hint": "« Vont » is already conjugated. What form follows aller in the near future?",
    "explanation": "Use aller + infinitive for the near future. In « vont se rencontrer », rencontrer stays in the infinitive and se indicates that the members will meet one another.",
    "promptGlosses": "Ma collègue~my colleague|Catherine et moi~Catherine and I|avons décidé~decided|de créer~to start|un club de lecture~a book club|Les membres~the members|du club~of the club|vont~are going to|se~one another (with the following verb)|le premier mercredi~the first Wednesday|du mois~of the month|à midi~at noon|Si~if|cette activité~this activity|vous intéresse~interests you|veuillez~please|répondre~reply|à ce courriel~to this email"
  },
  {
    "prompt": "Je suis responsable de la rédaction du discours que le président prononcera lors de la conférence annuelle. Chaque directeur pourrait-il m’envoyer un résumé des réalisations de son équipe, ____________ la liste des projets terminés et le nombre d’employés embauchés?",
    "choices": [
      {"text":"en inclus","english":"not the standard expression for “including”","correct":false},
      {"text":"y comprend","english":"includes there / in it; not “including”","correct":false},
      {"text":"en contenant","english":"while containing / by containing","correct":false},
      {"text":"y compris","english":"including","correct":true}
    ],
    "hint": "The writer names two items that should be part of the summary. Look for “including.”",
    "explanation": "Y compris is a fixed expression meaning “including.” Put it before a noun or list to name something included in a larger whole.",
    "promptGlosses": "Je~I|suis responsable~am responsible|de la rédaction~for writing / drafting|du discours~the speech|que~that|le président~the president|prononcera~will deliver|lors de~during / at|la conférence annuelle~the annual conference|Chaque directeur~each director|pourrait-il~could they (in a question)|m’envoyer~send me|un résumé~a summary|des réalisations~of the achievements|de son équipe~of their team|la liste~the list|des projets terminés~of completed projects|et~and|le nombre~the number|d’employés embauchés~of employees hired"
  },
  {
    "prompt": "Il y a plusieurs étapes à suivre dans le traitement d’une plainte. Il faut tout ____________ communiquer avec le client pour obtenir plus d’information, ce qui permettra de mieux comprendre le problème.",
    "choices": [
      {"text":"avant","english":"before","correct":false},
      {"text":"d’avant","english":"from before / previous","correct":false},
      {"text":"d’abord","english":"first / at first","correct":true},
      {"text":"devant","english":"in front of","correct":false}
    ],
    "hint": "The passage describes steps in a process. Look for the expression that signals the first step.",
    "explanation": "Tout d’abord means “first of all.” Use it to introduce the first item or step in a sequence.",
    "promptGlosses": "Il y a~there are|plusieurs étapes~several steps|à suivre~to follow|dans le traitement~in the handling|d’une plainte~of a complaint|Il faut~you need to|tout~all / very (part of the sequencing phrase)|communiquer~communicate|avec le client~with the client|pour~to / in order to|obtenir~get / obtain|plus d’information~more information|ce qui~which|permettra de~will make it possible to|mieux comprendre~better understand|le problème~the problem"
  },
  {
    "prompt": "Nous devons faire passer des tests à 100 étudiants universitaires. Peux-tu vérifier combien coûte la location de deux ____________ dans les universités de la ville?",
    "choices": [
      {"text":"locaux grands","english":"large premises (unusual order here)","correct":false},
      {"text":"locaux grandes","english":"large premises (gender mismatch)","correct":false},
      {"text":"grands locaux","english":"large premises / rooms","correct":true},
      {"text":"grandes locaux","english":"large premises (gender mismatch)","correct":false}
    ],
    "hint": "« Deux » makes the noun plural. Check the gender of « un local » and the usual position of grand.",
    "explanation": "« Grands locaux » is the usual order for “large premises.” Locaux is masculine plural, so grand becomes grands, not grandes. With a neutral description, grand normally precedes the noun.",
    "promptGlosses": "Nous~we|devons~have to|faire passer des tests~administer tests|à~to|100 étudiants universitaires~100 university students|Peux-tu~can you|vérifier~check|combien coûte~how much it costs|la location~the rental|de deux~of two|dans les universités~at the universities|de la ville~in the city"
  },
  {
    "prompt": "J’ai terminé la rédaction du rapport annuel de notre division. Pourrais-tu le réviser et me dire si tu souhaites y insérer des ____________?",
    "choices": [
      {"text":"additionnels renseignements","english":"additional information (unusual order here)","correct":false},
      {"text":"additionnelles renseignements","english":"additional information (gender mismatch)","correct":false},
      {"text":"renseignements additionnelles","english":"additional information (gender mismatch)","correct":false},
      {"text":"renseignements additionnels","english":"additional information","correct":true}
    ],
    "hint": "Start from « un renseignement ». Check agreement and the usual position of the adjective.",
    "explanation": "Renseignements is masculine plural, so use additionnels. This descriptive adjective normally follows the noun: « renseignements additionnels », meaning “additional information.”",
    "promptGlosses": "J’ai terminé~I’ve finished|la rédaction~writing / drafting|du rapport annuel~the annual report|de notre division~of our division|Pourrais-tu~could you|le réviser~review it|et~and|me dire~tell me|si~if / whether|tu~you|souhaites~would like|y insérer~to insert into it|des~some"
  },
  {
    "prompt": "Le mois prochain, j’irai rencontrer les employés qui travaillent ____________ Winnipeg pour leur présenter le nouveau logiciel de gestion des congés. Peux-tu m’aider à préparer ma présentation?",
    "choices": [
      {"text":"à","english":"in / at / to","correct":true},
      {"text":"en","english":"in / to (often with countries or regions)","correct":false},
      {"text":"dans","english":"in / inside","correct":false},
      {"text":"dedans","english":"inside (adverb)","correct":false}
    ],
    "hint": "Winnipeg is a city. Think of the preposition in « à Paris ».",
    "explanation": "Use à with most city names to mean “in” or “to”: « travailler à Winnipeg ». En is used with many country and region names instead.",
    "promptGlosses": "Le mois prochain~next month|j’irai~I’ll go|rencontrer~meet|les employés~the employees|qui~who|travaillent~work|Winnipeg~Winnipeg (city)|pour~to / in order to|leur présenter~present to them|le nouveau logiciel~the new software|de gestion des congés~for managing leave|Peux-tu~can you|m’aider~help me|à préparer~prepare|ma présentation~my presentation"
  },
  {
    "prompt": "Peux-tu me rendre service et aller chercher un colis au bureau de poste? Tu peux ensuite le déposer sur le bureau ____________ Lucie et moi partageons. Merci!",
    "choices": [
      {"text":"avec qui","english":"with whom","correct":false},
      {"text":"de quoi","english":"of what / what with","correct":false},
      {"text":"que","english":"that / which (direct object)","correct":true},
      {"text":"qui","english":"who / that / which (subject)","correct":false}
    ],
    "hint": "Who shares? Lucie and the speaker. What do they share? The desk.",
    "explanation": "Use the relative pronoun que when the noun is the direct object of the following verb: « Lucie et moi partageons le bureau ». Use qui when the noun is the subject of that verb.",
    "promptGlosses": "Peux-tu~can you|me rendre service~do me a favor|et~and|aller chercher~go pick up|un colis~a package|au bureau de poste~at the post office|Tu~you|peux ensuite~can then|le déposer~drop it off|sur le bureau~on the desk|Lucie et moi~Lucie and I|partageons~share|Merci~thank you"
  },
  {
    "prompt": "Pour nous permettre de bien répondre à vos besoins, nous vous demandons de remplir le questionnaire de demande d’information. Les renseignements que ____________ fournirez demeureront confidentiels.",
    "choices": [
      {"text":"vous les","english":"you + them","correct":false},
      {"text":"vous en","english":"you + some / of it","correct":false},
      {"text":"nous vous","english":"we + you / to you","correct":false},
      {"text":"vous nous","english":"you + to us","correct":true}
    ],
    "hint": "Use « fournirez » to identify who is providing the information, then ask who receives it.",
    "explanation": "Fournirez is the vous form. In « les renseignements que vous nous fournirez », vous is the subject, nous means “to us,” and que already stands for the information provided.",
    "promptGlosses": "Pour~in order to|nous permettre~allow us|de bien répondre~to respond effectively|à vos besoins~to your needs|nous~we|vous demandons~ask you|de remplir~to fill out|le questionnaire~the questionnaire|de demande d’information~for requesting information|Les renseignements~the information|que~that / which|fournirez~will provide|demeureront~will remain|confidentiels~confidential"
  },
  {
    "prompt": "Cet été encore, des étudiants du Yukon pourront participer au projet spécial sur les changements climatiques. Le bureau de Whitehorse, qui dirige le projet, espère recruter ____________ d’étudiants que l’été dernier.",
    "choices": [
      {"text":"autant","english":"as much / as many","correct":true},
      {"text":"aussi","english":"also / as (with adjectives or adverbs)","correct":false},
      {"text":"assez","english":"enough / quite","correct":false},
      {"text":"alors","english":"then / so","correct":false}
    ],
    "hint": "The comparison is about how many students, not how strongly something happens.",
    "explanation": "Use « autant de + noun + que » to compare equal quantities: « autant d’étudiants que l’été dernier ». Use aussi ... que with an adjective or adverb to compare degree.",
    "promptGlosses": "Cet été encore~this summer again|des étudiants~some students|du Yukon~from Yukon|pourront~will be able to|participer~participate|au projet spécial~in the special project|sur les changements climatiques~on climate change|Le bureau~the office|de Whitehorse~in Whitehorse|qui~which|dirige le projet~leads the project|espère~hopes|recruter~to recruit|d’étudiants~students (after a quantity)|que~as / than|l’été dernier~last summer"
  },
  {
    "prompt": "Le gestionnaire est très satisfait de la progression du projet. En effet, la façon ____________ nous travaillons assurera le respect des dates d’échéance.",
    "choices": [
      {"text":"dont","english":"of which / how in la façon dont","correct":true},
      {"text":"selon","english":"according to / depending on","correct":false},
      {"text":"qui","english":"who / which (subject)","correct":false},
      {"text":"quel","english":"which / what","correct":false}
    ],
    "hint": "« La façon » means “the way.” Look for the pronoun in the pattern “the way (that) we work.”",
    "explanation": "« La façon dont + subject + verb » is a standard way to say “the way someone does something.” « La façon dont nous travaillons » means “the way we work.”",
    "promptGlosses": "Le gestionnaire~the manager|est~is|très satisfait~very pleased|de la progression~with the progress|du projet~of the project|En effet~indeed / in fact|la façon~the way|nous~we|travaillons~work|assurera~will ensure|le respect~compliance / adherence|des dates d’échéance~to the deadlines"
  },
  {
    "prompt": "Le Service des ressources humaines ____________ un nouvel atelier en février. Inscrivez-vous et venez découvrir comment accélérer l’embauche d’étudiants pour l’été prochain.",
    "choices": [
      {"text":"offrirait","english":"would offer","correct":false},
      {"text":"offrira","english":"will offer","correct":true},
      {"text":"offrait","english":"was offering / used to offer","correct":false},
      {"text":"offert","english":"offered (past participle)","correct":false}
    ],
    "hint": "« En février » is part of an announcement of a planned event. Use the form for a future action.",
    "explanation": "Offrira is the simple future of offrir for a singular subject such as « le Service ». Offrirait means “would offer,” while offrait describes the past.",
    "promptGlosses": "Le Service des ressources humaines~the Human Resources Department|un nouvel atelier~a new workshop|en février~in February|Inscrivez-vous~sign up|et~and|venez découvrir~come find out|comment~how|accélérer~to speed up|l’embauche~the hiring|d’étudiants~of students|pour l’été prochain~for next summer"
  },
  {
    "prompt": "J’ai demandé à Steve s’il voulait s’occuper de la formation des nouveaux commis. J’attends toujours sa réponse. Il devrait ____________ donner avant vendredi.",
    "choices": [
      {"text":"me la","english":"it (feminine), to me","correct":true},
      {"text":"le ma","english":"wrong order/form for “it to me”","correct":false},
      {"text":"ma","english":"my (feminine)","correct":false},
      {"text":"la me","english":"wrong order for “it to me”","correct":false}
    ],
    "hint": "Replace « à moi » and « sa réponse » with pronouns. Which one comes first?",
    "explanation": "Me means “to me,” and la replaces the feminine singular « sa réponse ». Put me before la, and place both before the infinitive they belong to: « devrait me la donner ».",
    "promptGlosses": "J’ai demandé~I asked|à Steve~Steve (the person asked)|s’il~if he|voulait~wanted|s’occuper de~to take care of|la formation~the training|des nouveaux commis~of the new clerks|J’attends toujours~I’m still waiting for|sa réponse~his reply|Il~he|devrait~should|donner~give|avant vendredi~before Friday"
  },
  {
    "prompt": "J’ai complété les réservations pour le voyage à Vancouver. Ta collègue Rita et toi ____________ les documents nécessaires par courriel avant demain, 16 h. Bon voyage!",
    "choices": [
      {"text":"LL recevrai","english":"I will receive (recevrai; LL is not part of the verb)","correct":false},
      {"text":"recevrez","english":"you will receive (vous)","correct":true},
      {"text":"recevront","english":"they will receive","correct":false},
      {"text":"recevras","english":"you will receive (tu)","correct":false}
    ],
    "hint": "Rita + toi refers to more than one person, including the person being addressed. Which subject pronoun replaces them?",
    "explanation": "« Rita et toi » takes the vous form. In the simple future, recevoir becomes « vous recevrez »: “you will receive.”",
    "promptGlosses": "J’ai complété~I completed|les réservations~the bookings|pour le voyage~for the trip|à Vancouver~to Vancouver|Ta collègue~your colleague|Rita et toi~Rita and you|les documents nécessaires~the necessary documents|par courriel~by email|avant demain~before tomorrow|16 h~4 p.m.|Bon voyage~have a good trip"
  },
  {
    "prompt": "Des membres d’un comité de sélection souhaitent réserver une salle de conférence du 20 au 24 mars pour faire passer des entrevues. Comme ____________ sera libre à ce moment-là, elle sera mise à leur disposition.",
    "choices": [
      {"text":"celle de nous","english":"the one of us (not the standard form for “ours”)","correct":false},
      {"text":"la nôtre","english":"ours (feminine singular)","correct":true},
      {"text":"celle à nous","english":"the one belonging to us (nonstandard here)","correct":false},
      {"text":"notre","english":"our (before a noun)","correct":false}
    ],
    "hint": "The blank replaces « notre salle » completely. Match the gender of salle.",
    "explanation": "Use la nôtre for “ours” when it replaces a feminine singular noun such as « salle ». Notre is a possessive determiner and normally needs a noun after it.",
    "promptGlosses": "Des membres~some members|d’un comité de sélection~of a selection committee|souhaitent~wish / would like|réserver~to book|une salle de conférence~a conference room|du 20 au 24 mars~from March 20 to 24|pour~to / in order to|faire passer des entrevues~conduct interviews|Comme~since / as|sera libre~will be available|à ce moment-là~at that time|elle~it (the room)|sera mise~will be made|à leur disposition~available to them"
  },
  {
    "prompt": "La mission de notre organisation est d’aider les jeunes entrepreneurs à lancer leur entreprise. Notre équipe leur donne des conseils, ____________ plus de leur expliquer les programmes offerts.",
    "choices": [
      {"text":"de","english":"of / from","correct":false},
      {"text":"au","english":"to the / at the (à + le)","correct":false},
      {"text":"le","english":"the (masculine)","correct":false},
      {"text":"en","english":"in (as in en plus de)","correct":true}
    ],
    "hint": "The team does one thing in addition to another. Look for the start of that fixed expression.",
    "explanation": "Use « en plus de + noun or infinitive » to mean “in addition to” or “besides.” Here, « en plus de leur expliquer » means “in addition to explaining to them.”",
    "promptGlosses": "La mission~the mission|de notre organisation~of our organization|est~is|d’aider~to help|les jeunes entrepreneurs~young entrepreneurs|à lancer~launch|leur entreprise~their business|Notre équipe~our team|leur donne~gives them|des conseils~advice|plus de~addition to (part of the expression)|leur expliquer~explaining to them|les programmes offerts~the programs offered"
  },
  {
    "prompt": "Comme je dois aller à Moncton durant quelques jours, je ne ____________ pas assister à la réunion d’équipe mercredi prochain. Emma m’appellera s’il y a un problème.",
    "choices": [
      {"text":"pourras","english":"you will be able to (tu)","correct":false},
      {"text":"pourrais","english":"would be able to (je or tu)","correct":false},
      {"text":"pourrai","english":"I will be able to","correct":true},
      {"text":"pouvais","english":"could / was able to (imperfect)","correct":false}
    ],
    "hint": "« Je » is the subject and « mercredi prochain » places the action in the future.",
    "explanation": "Pourrai is the simple future of pouvoir with je. « Je ne pourrai pas » states a future inability. Pourrais is conditional and would suggest a condition or a more tentative statement.",
    "promptGlosses": "Comme~since / as|je~I|dois aller~have to go|à Moncton~to Moncton|durant quelques jours~for a few days|je~I|ne~not (first part of the negation)|pas~not (second part of the negation)|assister à~attend|la réunion d’équipe~the team meeting|mercredi prochain~next Wednesday|Emma~Emma (name)|m’appellera~will call me|s’il y a~if there is|un problème~a problem"
  },
  {
    "prompt": "Martine a pris sa retraite la semaine passée. C’était elle qui s’occupait d’arroser les plantes de notre bureau. Est-ce que quelqu’un ____________ vous veut le faire à sa place?",
    "choices": [
      {"text":"après","english":"after","correct":false},
      {"text":"auprès","english":"with / from / in the company of","correct":false},
      {"text":"parmi","english":"among","correct":true},
      {"text":"dans","english":"in / inside","correct":false}
    ],
    "hint": "You are looking for one person within a group. Think “among” or “one of you.”",
    "explanation": "Parmi means “among” and introduces the group from which someone or something is selected: « quelqu’un parmi vous » means “one of you.”",
    "promptGlosses": "Martine~Martine (name)|a pris sa retraite~retired|la semaine passée~last week|C’était elle~she was the one|qui~who|s’occupait d’arroser~used to take care of watering|les plantes~the plants|de notre bureau~in our office|Est-ce que~question marker|quelqu’un~someone / anyone|vous~you|veut~wants|le faire~to do it|à sa place~in her place"
  },
  {
    "prompt": "Hakim m’a dit qu’une nouvelle stagiaire travaillait ici depuis deux jours. Malheureusement, j’étais absente et je n’ai ____________ la chance de la rencontrer.",
    "choices": [
      {"text":"à pas eu aussi","english":"not a standard phrase","correct":false},
      {"text":"aussi pas eu","english":"not a standard order for “not yet”","correct":false},
      {"text":"eu encore pas","english":"wrong order for “not yet had”","correct":false},
      {"text":"pas encore eu","english":"not yet had","correct":true}
    ],
    "hint": "The meaning is “not yet.” Find the auxiliary « ai » and place the two words before « eu ».",
    "explanation": "In « je n’ai pas encore eu », ne goes before the auxiliary ai, and pas encore goes between ai and the past participle eu. Pas encore means “not yet.”",
    "promptGlosses": "Hakim~Hakim (name)|m’a dit~told me|qu’une nouvelle stagiaire~that a new intern|travaillait~had been working|ici~here|depuis deux jours~for two days|Malheureusement~unfortunately|j’étais absente~I was away|et~and|je~I|n’ai~have (negative past tense construction)|la chance~the chance|de la rencontrer~to meet her"
  },
  {
    "prompt": "Le processus d’embauche pour le poste de camionneur avance rapidement. Nous ____________ à l’étape de la vérification des références. Le processus sera donc terminé dans trois jours.",
    "choices": [
      {"text":"avons rendus","english":"incorrect auxiliary/agreement for “have reached” here","correct":false},
      {"text":"rendrons","english":"will return / render","correct":false},
      {"text":"rendons","english":"return / render (present)","correct":false},
      {"text":"sommes rendus","english":"have reached / are at","correct":true}
    ],
    "hint": "The sentence describes the stage already reached, not a future step. Look for the construction with être.",
    "explanation": "« Être rendu à » is common in Canadian French for “to have reached” or “to be at” a stage. « Nous sommes rendus » uses être, and rendu agrees with nous.",
    "promptGlosses": "Le processus d’embauche~the hiring process|pour le poste~for the position|de camionneur~of truck driver|avance rapidement~is moving quickly|Nous~we|à l’étape~at the stage|de la vérification~of checking|des références~references|Le processus~the process|sera donc terminé~will therefore be finished|dans trois jours~in three days"
  },
  {
    "prompt": "Le président organisera des rencontres afin d’expliquer la nouvelle mission de l’organisation et de présenter les objectifs à atteindre. Vous pourrez également en profiter pour lui poser des questions ____________ tout autre sujet qui vous préoccupe.",
    "choices": [
      {"text":"à","english":"to / at","correct":false},
      {"text":"de","english":"of / from","correct":false},
      {"text":"sur","english":"about / on","correct":true},
      {"text":"pour","english":"for","correct":false}
    ],
    "hint": "The blank introduces the topic of the questions, not the person being asked. That person is already represented by « lui ».",
    "explanation": "Use « poser des questions sur un sujet » for asking questions about a topic. Use à for the person you ask: « poser une question à quelqu’un ».",
    "promptGlosses": "Le président~the president|organisera~will organize|des rencontres~meetings|afin d’expliquer~in order to explain|la nouvelle mission~the new mission|de l’organisation~of the organization|et~and|de présenter~to present|les objectifs à atteindre~the goals to achieve|Vous~you|pourrez~will be able to|également~also|en profiter~take the opportunity|pour~to / in order to|lui poser des questions~ask them questions|tout autre sujet~any other topic|qui~that|vous préoccupe~concerns you"
  },
  {
    "prompt": "Il a refusé ____________ nos offres.",
    "choices": [
      {"text":"tous","english":"all (masculine plural)","correct":false},
      {"text":"tout","english":"all (masculine singular)","correct":false},
      {"text":"toute","english":"all (feminine singular)","correct":false},
      {"text":"toutes","english":"all (feminine plural)","correct":true}
    ],
    "hint": "What noun does the blank describe? Check its gender and number.",
    "explanation": "Tout agrees with the noun it goes with. Offres is feminine plural, so use toutes: « toutes nos offres »."
  },
  {
    "prompt": "Madeleine? Elle ____________. Elle est en train de traduire la présentation de la semaine prochaine.",
    "choices": [
      {"text":"a occupé","english":"occupied (something)","correct":false},
      {"text":"s’occupe","english":"takes care of","correct":false},
      {"text":"s’est occupée","english":"took care of","correct":false},
      {"text":"est occupée","english":"is busy","correct":true}
    ],
    "hint": "Is Madeleine busy, or is she taking care of something?",
    "explanation": "« Être occupé(e) » means “to be busy.” « S’occuper de » means “to take care of” and needs an object. Madeleine is busy: « Elle est occupée »."
  },
  {
    "prompt": "Ce courriel, ____________ faut-il l'envoyer?",
    "choices": [
      {"text":"quelle adresse","english":"which address","correct":false},
      {"text":"à quelle adresse","english":"to which address","correct":true},
      {"text":"à quel adresse","english":"to which address (wrong agreement)","correct":false},
      {"text":"quel adresse","english":"which address (wrong agreement)","correct":false}
    ],
    "hint": "You send something to an address. Which preposition do you need? Is adresse masculine or feminine?",
    "explanation": "« Envoyer quelque chose à » needs the preposition à, and quel agrees with adresse, which is feminine: « à quelle adresse »."
  },
  {
    "prompt": "Dites-moi si je peux vous ____________.",
    "choices": [
      {"text":"avoir utile","english":"to have useful","correct":false},
      {"text":"soyez utile","english":"be useful (imperative/subjunctive form)","correct":false},
      {"text":"être utile","english":"to be useful","correct":true},
      {"text":"être utilisé","english":"to be used","correct":false}
    ],
    "hint": "After pouvoir, which verb form do you need?",
    "explanation": "After pouvoir the verb is an infinitive, and the expression is « être utile à quelqu’un » (to be useful to someone). « Être utilisé » means “to be used.”"
  },
  {
    "prompt": "Il ____________ le président de la réunion.",
    "choices": [
      {"text":"a déplacé","english":"moved","correct":false},
      {"text":"a replacé","english":"put back","correct":false},
      {"text":"a remplacé","english":"replaced","correct":true},
      {"text":"a joué","english":"played","correct":false}
    ],
    "hint": "Someone took the president’s place at the meeting.",
    "explanation": "Remplacer means “to replace” or “to stand in for.” Déplacer (move), replacer (put back) and jouer (play) make no sense here."
  },
  {
    "prompt": "Assure-toi de vérifier la date ____________ de chaque commande.",
    "choices": [
      {"text":"de livraison","english":"delivery","correct":true},
      {"text":"délivraison","english":"(not a word)","correct":false},
      {"text":"de délivraison","english":"(not a word)","correct":false},
      {"text":"de livraisson","english":"delivery (misspelled)","correct":false}
    ],
    "hint": "How do you say “delivery date” in French? Watch the spelling.",
    "explanation": "Delivery is livraison, so « la date de livraison ». « Délivraison » does not exist, and « livraisson » is misspelled."
  },
  {
    "prompt": "____________ à votre question, sachez que je suis tout à fait d'accord avec vous sur ce point.",
    "choices": [
      {"text":"En retour","english":"in return","correct":false},
      {"text":"En réponse","english":"in response","correct":true},
      {"text":"En répondant","english":"by answering","correct":false},
      {"text":"En réplique","english":"in reply (retort)","correct":false}
    ],
    "hint": "Which expression means “In response to your question”?",
    "explanation": "« En réponse à votre question » means “In response to your question.” The other options do not fit this context."
  },
  {
    "prompt": "Il ____________ l'affaire avec tact.",
    "choices": [
      {"text":"a agi","english":"acted","correct":false},
      {"text":"s’est occupé","english":"took care (needs « de »)","correct":false},
      {"text":"a manipulé","english":"handled physically","correct":false},
      {"text":"a traité","english":"dealt with","correct":true}
    ],
    "hint": "The verb needs a direct object: « ___ l’affaire ».",
    "explanation": "« Il a traité l’affaire avec tact » means “He dealt with the matter tactfully.” Agir takes no direct object, « s’occuper » needs de (« s’est occupé de l’affaire »), and manipuler means to handle physically."
  },
  {
    "prompt": "Mon patron? ____________ plusieurs fois de me procurer un meilleur fauteuil pour le travail.",
    "choices": [
      {"text":"J’ai lui demandé","english":"I asked him (wrong order)","correct":false},
      {"text":"Je lui ai demandé","english":"I asked him","correct":true},
      {"text":"Je l’ai demandé","english":"I asked it","correct":false},
      {"text":"J’ai demandé à lui","english":"I asked to him (wrong form)","correct":false}
    ],
    "hint": "Where does the object pronoun go in the passé composé? You ask something « à quelqu’un ».",
    "explanation": "You ask something of someone (« demander à quelqu’un »), so use the indirect pronoun lui, placed before the auxiliary: « Je lui ai demandé »."
  },
  {
    "prompt": "Ils nous ont promis ____________ à haute vitesse.",
    "choices": [
      {"text":"une branche","english":"a branch","correct":false},
      {"text":"une branchement","english":"a connection (wrong gender)","correct":false},
      {"text":"une connexion","english":"a connection","correct":true},
      {"text":"une connection","english":"a connection (English spelling)","correct":false}
    ],
    "hint": "High-speed Internet access: watch the gender and the French spelling.",
    "explanation": "« Une connexion à haute vitesse » is a high-speed connection. Branchement would work, but it is masculine (« un branchement »), and « connection » is the English spelling."
  },
  {
    "passage": "Cet atelier (1) a permis la mise en place d'un système de réseautage étendu (2) à plusieures (3) institutions non gouvernementales.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"Cet atelier","english":"This workshop","correct":false},
      {"text":"étendu","english":"extended","correct":false},
      {"text":"plusieures","english":"several (wrong spelling)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Check the spelling of the word meaning “several.”",
    "explanation": "Plusieurs never changes: there is no feminine form « plusieures »."
  },
  {
    "passage": "Voilà ce que je te suggère. Annulons la réunion de demain et remettons-la (1) à la semaine prochaine. Comme ça (2), on aura le temps de faire les dernières vérifications dans les documents et de meilleur (3) se préparer.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"remettons-la","english":"let’s postpone it","correct":false},
      {"text":"Comme ça","english":"that way","correct":false},
      {"text":"meilleur","english":"better (adjective)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Before a verb, do you need an adjective or an adverb?",
    "explanation": "Meilleur is an adjective and goes with a noun. Before a verb, use the adverb mieux: « de mieux se préparer »."
  },
  {
    "passage": "Je suis désolé pour demain, Pénélope, mais je ne peux malheureusement pas t'accorder (1) le congé demandé. La traduction du document doit absolument être terminé (2) pour demain, 17 h, et tu es la seule qui puisse (3) le faire.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"t’accorder","english":"grant you","correct":false},
      {"text":"être terminé","english":"be finished","correct":true},
      {"text":"puisse","english":"can (subjunctive)","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "After être, the past participle agrees with the subject. What is the subject?",
    "explanation": "After être, the participle agrees with the subject traduction, which is feminine singular: « doit être terminée »."
  },
  {
    "passage": "Savait-tu (1) qu'Ariane avait été nommée nouvelle directrice adjointe? Je te dis (2) que la nouvelle s'est répandue comme une traînée de poudre partout (3) dans la division.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"Savait-tu","english":"Did you know (wrong ending)","correct":true},
      {"text":"dis","english":"tell","correct":false},
      {"text":"partout","english":"everywhere","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Check the verb ending for tu.",
    "explanation": "With tu, the imperfect of savoir is savais: « Savais-tu ». « Savait » is the il/elle form."
  },
  {
    "passage": "Salut Robert. Peux-tu me dire (1) à qui je dois envoyer le chèque en ce qui concerne le contrat de service Internet? Il ne faut pas que j'oublie de l'envoyer (2), car la date d'échéance est demain, le 30 avril (3).",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"me dire","english":"tell me","correct":false},
      {"text":"l’envoyer","english":"send it","correct":false},
      {"text":"le 30 avril","english":"April 30","correct":false},
      {"text":"aucune correction","english":"no correction","correct":true}
    ],
    "hint": "Check each underlined part carefully. It is possible that nothing is wrong.",
    "explanation": "There is no error. « Peux-tu me dire », « de l’envoyer » and « le 30 avril » are all correct."
  },
  {
    "prompt": "Notre directrice nous rencontrera dès qu’elle ____________ de sa rencontre avec le sous-ministre.",
    "choices": [
      {"text":"sera revenue","english":"will have come back (feminine)","correct":true},
      {"text":"sera revenu","english":"will have come back (masculine)","correct":false},
      {"text":"sera retourné","english":"will have gone back (masculine)","correct":false},
      {"text":"sera retournée","english":"will have gone back (feminine)","correct":false}
    ],
    "hint": "The director (elle) is coming back from a meeting. Which verb means “come back,” and does the participle agree?",
    "explanation": "Revenir means “to come back,” and with être the participle agrees with elle: « sera revenue ». Retourner means “to go back (again),” which does not fit."
  },
  {
    "prompt": "La note de frais ____________ par le service des finances.",
    "choices": [
      {"text":"sera payé","english":"will be paid (wrong agreement)","correct":false},
      {"text":"sera réglée","english":"will be settled","correct":true},
      {"text":"sera réglé","english":"will be settled (wrong agreement)","correct":false},
      {"text":"seront réglées","english":"will be settled (plural)","correct":false}
    ],
    "hint": "What is the subject? Make the participle agree with it.",
    "explanation": "Régler means “to pay, to settle.” The participle agrees with « la note », which is feminine singular: « La note de frais sera réglée »."
  },
  {
    "prompt": "Si cette politique est adoptée telle quelle, elle ____________ une augmentation des dépenses pour ce ministère.",
    "choices": [
      {"text":"aura entraîné","english":"will have led to","correct":false},
      {"text":"entraînera","english":"will lead to","correct":true},
      {"text":"entraînerait","english":"would lead to","correct":false},
      {"text":"aurait entraîné","english":"would have led to","correct":false}
    ],
    "hint": "The sentence starts with « Si + present ». Which tense follows?",
    "explanation": "After « si + présent », use the futur simple: « elle entraînera ». Entraîner here means “to lead to, to bring about.”"
  },
  {
    "prompt": "Je ____________ que l'ordre du jour avait été établi par les deux parties.",
    "choices": [
      {"text":"lui ai rappelé","english":"reminded him/her","correct":true},
      {"text":"l’ai rappelé","english":"reminded him (direct pronoun)","correct":false},
      {"text":"m’ai rappelé","english":"reminded myself (wrong auxiliary)","correct":false},
      {"text":"rappelle à lui","english":"remind to him","correct":false}
    ],
    "hint": "You remind something « à quelqu’un ». Which pronoun is indirect?",
    "explanation": "« Rappeler quelque chose à quelqu’un » needs the indirect pronoun lui, placed before the auxiliary: « Je lui ai rappelé »."
  },
  {
    "prompt": "Ils ____________ de notre mise en demeure hier.",
    "choices": [
      {"text":"ont chargé réception","english":"(not an expression)","correct":false},
      {"text":"ont accusé réception","english":"acknowledged receipt","correct":true},
      {"text":"ont accusé le reçu","english":"acknowledged the receipt (wrong expression)","correct":false},
      {"text":"ont reçu","english":"received","correct":false}
    ],
    "hint": "Which expression means “to acknowledge receipt of”?",
    "explanation": "« Accuser réception de » means “to acknowledge receipt of.” « Ils ont reçu » would need a direct object without de. A « mise en demeure » is a formal demand."
  },
  {
    "prompt": "Si nous ne passons pas une commande d'ici peu, je crains que ____________ de papier pour les imprimantes de l'étage.",
    "choices": [
      {"text":"nous manquons","english":"we run out (present)","correct":false},
      {"text":"nous manquerons","english":"we will run out","correct":false},
      {"text":"nous manquions","english":"we run out (subjunctive)","correct":true},
      {"text":"nous manquerions","english":"we would run out","correct":false}
    ],
    "hint": "Which mood follows « je crains que »?",
    "explanation": "« Craindre que » (to be afraid that) takes the subjunctive: « je crains que nous manquions »."
  },
  {
    "prompt": "Vous devez savoir qu'elle n'a pas ____________ des personnes de moins de seize ans dans ce rapport.",
    "choices": [
      {"text":"tenu compte","english":"taken into account","correct":true},
      {"text":"tenue compte","english":"taken into account (wrong agreement)","correct":false},
      {"text":"tenu à compter","english":"(wrong expression)","correct":false},
      {"text":"tenue le compte","english":"(wrong expression)","correct":false}
    ],
    "hint": "The expression is « tenir compte de ». Does the participle change?",
    "explanation": "« Tenir compte de » means “to take into account,” and in this expression tenu does not change: « elle n’a pas tenu compte des personnes »."
  },
  {
    "prompt": "Ils ____________ s'assurer de ne pas contrevenir aux lois sur la concurrence.",
    "choices": [
      {"text":"auraient dû","english":"should have","correct":true},
      {"text":"auraient du","english":"should have (missing accent)","correct":false},
      {"text":"auraient due","english":"should have (wrong agreement)","correct":false},
      {"text":"auraient dut","english":"(not a word)","correct":false}
    ],
    "hint": "How is the past participle of devoir spelled?",
    "explanation": "The participle of devoir is dû, with a circumflex to tell it apart from du (of the). « Auraient dû » means “should have.”"
  },
  {
    "prompt": "Ils ont fait leurs profits grâce à la vente de produits ____________.",
    "choices": [
      {"text":"dérivés","english":"derived (tie-in)","correct":true},
      {"text":"dérivants","english":"drifting","correct":false},
      {"text":"derrivés","english":"derived (misspelled)","correct":false},
      {"text":"derrivants","english":"drifting (misspelled)","correct":false}
    ],
    "hint": "Which word means “derived” and how many r’s does it have?",
    "explanation": "« Produits dérivés » are tie-in or spin-off products. Dérivant means “drifting,” and both words take only one r."
  },
  {
    "prompt": "On embauchera ____________ économiste cette année.",
    "choices": [
      {"text":"un nouveau","english":"a new (before a consonant)","correct":false},
      {"text":"un nouvel","english":"a new (before a vowel)","correct":true},
      {"text":"un nouvelle","english":"a new (feminine)","correct":false},
      {"text":"une nouveau","english":"a new (wrong article)","correct":false}
    ],
    "hint": "Économiste starts with a vowel. What happens to nouveau?",
    "explanation": "Before a masculine noun starting with a vowel or silent h, nouveau becomes nouvel: « un nouvel économiste » (like bel, vieil)."
  },
  {
    "prompt": "Excusez-moi ____________ fait attendre.",
    "choices": [
      {"text":"de vous avoir","english":"for having made you","correct":true},
      {"text":"vous avoir","english":"having you (missing « de »)","correct":false},
      {"text":"pour avoir vous","english":"(wrong preposition and order)","correct":false},
      {"text":"d’avoir vous","english":"(wrong order)","correct":false}
    ],
    "hint": "Which preposition follows « excusez-moi », and where does the pronoun go?",
    "explanation": "« Excusez-moi de » + infinitive, with the object pronoun before the auxiliary: « Excusez-moi de vous avoir fait attendre »."
  },
  {
    "prompt": "____________, j’ai téléphoné à Zabulon.",
    "choices": [
      {"text":"En retourner dans mon bureau","english":"(wrong verb form)","correct":false},
      {"text":"De retour à mon bureau","english":"Back in my office","correct":true},
      {"text":"Revenu à mon office","english":"(“office” is a false friend)","correct":false},
      {"text":"Au retour dans mon bureau","english":"(wrong preposition)","correct":false}
    ],
    "hint": "Which phrase means “Back in my office”?",
    "explanation": "« De retour à mon bureau » means “Back in my office.” « Office » is a false friend: a workplace room is a bureau. With en, you would need a gerund (« En retournant »)."
  },
  {
    "prompt": "Sortez quand ____________.",
    "choices": [
      {"text":"vous serez finis.","english":"you will be finished (wrong auxiliary)","correct":false},
      {"text":"vous êtes finis.","english":"you are finished (wrong auxiliary)","correct":false},
      {"text":"vous aurez fini.","english":"you will have finished","correct":true},
      {"text":"vous aurez été finis.","english":"you will have been finished","correct":false}
    ],
    "hint": "Finir uses avoir in compound tenses. Which action happens first?",
    "explanation": "Finir takes avoir, and the futur antérieur shows the action finishes before another future action: « quand vous aurez fini »."
  },
  {
    "prompt": "Pensez-vous que ça ____________ la peine d’embaucher une personne pour une si courte période de temps?",
    "choices": [
      {"text":"veuille","english":"wants (subjunctive of vouloir)","correct":false},
      {"text":"vaille","english":"is worth (subjunctive of valoir)","correct":true},
      {"text":"soit","english":"is (subjunctive of être)","correct":false},
      {"text":"veut","english":"wants (indicative)","correct":false}
    ],
    "hint": "The expression is « valoir la peine » (to be worth it).",
    "explanation": "« Valoir la peine » means “to be worth it.” Its subjunctive is vaille: « que ça vaille la peine ». Veuille comes from vouloir."
  },
  {
    "prompt": "Êtes-vous d’accord avec les récentes politiques de notre ministère concernant les toutes dernières ____________.",
    "choices": [
      {"text":"réductions des positions","english":"position reductions (anglicism)","correct":false},
      {"text":"coupures de postes","english":"job cuts (calque)","correct":false},
      {"text":"compressions de personnel","english":"staff cuts","correct":true},
      {"text":"abolitions de staff","english":"staff abolitions (anglicism)","correct":false}
    ],
    "hint": "Avoid words copied from English.",
    "explanation": "« Compressions de personnel » is correct French for staffing cuts. Position (for poste) and staff are anglicisms, and « coupures de postes » is a calque."
  },
  {
    "prompt": "Vous ____________ du fait que ce projet sera très couteux et passablement inutile.",
    "choices": [
      {"text":"devriez tenir le compte","english":"should keep the count (wrong expression)","correct":false},
      {"text":"devez tenez compte","english":"must take into account (wrong form)","correct":false},
      {"text":"auriez du tenir compte","english":"should have taken into account (missing accent)","correct":false},
      {"text":"devez tenir compte","english":"must take into account","correct":true}
    ],
    "hint": "Which option uses the right expression and an infinitive after devoir?",
    "explanation": "The expression is « tenir compte de », and devoir is followed by an infinitive: « vous devez tenir compte ». Dû needs a circumflex."
  },
  {
    "prompt": "Vous n’êtes pas autorisé ____________ prendre ce genre de décisions.",
    "choices": [
      {"text":"à","english":"to","correct":true},
      {"text":"de","english":"of","correct":false},
      {"text":"par","english":"by","correct":false},
      {"text":"pour","english":"for","correct":false}
    ],
    "hint": "Which preposition follows autoriser before an infinitive?",
    "explanation": "Autoriser takes à before an infinitive: « autorisé à prendre »."
  },
  {
    "passage": "Elles ont choisi de s'exprimées (1) devant le groupe pour faire taire les rumeurs voulant (2) qu'elles partent (3) toutes les deux pour des postes dans un autre ministère.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"s’exprimées","english":"to express themselves (wrong form)","correct":true},
      {"text":"voulant","english":"claiming","correct":false},
      {"text":"partent","english":"leave (subjunctive)","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "After a preposition such as de, what form does the verb take?",
    "explanation": "After a preposition, the verb is usually an infinitive: « choisi de s’exprimer »."
  },
  {
    "passage": "On lui a demandé de sauvegarder (1) les données (2) dans une banque compatible à celle (3) de la direction des achats.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"sauvegarder","english":"save","correct":false},
      {"text":"données","english":"data","correct":false},
      {"text":"à celle","english":"to the one","correct":false},
      {"text":"aucune correction","english":"no correction","correct":true}
    ],
    "hint": "Check each underlined part carefully. It is possible that nothing is wrong.",
    "explanation": "There is no error. Sauvegarder means “to save” and « les données » means “data.”"
  },
  {
    "passage": "Il n'y a rien qu'on puisse (1) faire pour améliorer leurs (2) situation étant donné que nous sommes nous-mêmes (3) des intervenants dans ce projet.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"puisse","english":"can (subjunctive)","correct":false},
      {"text":"leurs","english":"their (plural)","correct":true},
      {"text":"nous-mêmes","english":"ourselves","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Leur agrees with the noun that follows it. Is situation singular or plural?",
    "explanation": "Leur agrees with situation, which is singular, so no s: « leur situation »."
  },
  {
    "passage": "La pénurie de main-d'œuvre (1) dans cette région a obligée (2) les travailleurs à faire beaucoup d'heures supplémentaires au cours (3) de la dernière année.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"main-d’œuvre","english":"labour","correct":false},
      {"text":"a obligée","english":"has forced (feminine)","correct":true},
      {"text":"au cours","english":"during","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "With avoir, the participle agrees only with a direct object placed before the verb.",
    "explanation": "With avoir, the participle agrees with a direct object only if it comes before the verb. Here « les travailleurs » comes after, so: « a obligé »."
  },
  {
    "passage": "Mon patron m'a dit qu'il fallait (1) embaucher une firme informatique pour finir la programmation de l'outil en ligne (2). Personnellement, je ne suis pas d'accord avec cette décision qui me semble un peu précipité (3).",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"fallait","english":"was necessary","correct":false},
      {"text":"de l’outil en ligne","english":"of the online tool","correct":false},
      {"text":"précipité","english":"hasty","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "With sembler, as with être, the adjective agrees with the subject.",
    "explanation": "After sembler, the adjective agrees with the subject décision, which is feminine: « qui me semble un peu précipitée »."
  },
  {
    "passage": "Veuillez prendre note que la documentation que vous avez demandée (1) n'est plus disponible en format papier. Par contre (2), vous pouvez depuis (3) vous la procurer en ligne, en format électronique, sur le site Web des Publications du gouvernement du Canada.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"avez demandée","english":"requested","correct":false},
      {"text":"Par contre","english":"however","correct":false},
      {"text":"depuis","english":"since","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Does « since » make sense here, or do you need “now” or “from now on”?",
    "explanation": "Depuis means “since” or “for” and does not fit. Use désormais (from now on) or maintenant (now): « vous pouvez désormais vous la procurer »."
  },
  {
    "passage": "Vu les circonstances exceptionnels (1), l'agence accordera une semaine de congé de plus à tout le personnel. Vous bénéficierez (2) d'une période d'une année financière pour vous prévaloir de cette semaine de congé. Veillez (3) à respecter cette durée.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"exceptionnels","english":"exceptional (masculine plural)","correct":true},
      {"text":"bénéficierez","english":"will benefit","correct":false},
      {"text":"Veillez","english":"Make sure","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Circonstances is feminine plural. Does the adjective agree?",
    "explanation": "The adjective agrees with circonstances, which is feminine plural: « circonstances exceptionnelles »."
  },
  {
    "passage": "Je viens d'apprendre que c'est Michel qui sera chargé (1) de mettre sur pied (2) le nouveau programme de mentorat. C'est un bon choix, car il est titulaire d'un degré (3) en andragogie.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"sera chargé","english":"will be in charge","correct":false},
      {"text":"sur pied","english":"set up","correct":false},
      {"text":"degré","english":"degree (calque)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Which word is a calque of the English “degree”?",
    "explanation": "For a university degree, French uses diplôme, not degré: « titulaire d’un diplôme ». « Mettre sur pied » takes no s on pied."
  },
  {
    "passage": "En ce qui concerne le nouveau projet d'intégration des systèmes informatiques, d'après (1) les plus récentes statistiques, nous ne pouvons pas s'attendre (2) à ce que ce programme soit une réussite à 100 % (3).",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"d’après","english":"according to","correct":false},
      {"text":"s’attendre","english":"expect (wrong pronoun)","correct":true},
      {"text":"à 100 %","english":"100%","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "The subject is nous. Does the reflexive pronoun match?",
    "explanation": "The reflexive pronoun must match the subject nous: « nous ne pouvons pas nous attendre »."
  },
  {
    "passage": "Nous aimerions savoir si M. Bouchard a l’intention d’accepté (1) le poste de vérificateur principal à Toronto à la suite du concours qui a eu lieu (2) dans cette région le mois dernier. La date d'échéance pour donner sa réponse est fixée (3) au 20 juin.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"d’accepté","english":"to accept (wrong form)","correct":true},
      {"text":"a eu lieu","english":"took place","correct":false},
      {"text":"fixée","english":"set","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "What verb form follows the preposition de?",
    "explanation": "After de, use the infinitive: « l’intention d’accepter »."
  },
  {
    "passage": "Il est prévu (1) que les conséquences des modifications apportées (2) à la loi se feront sentir seulement l’an prochain, après que les fabricants auront eus (3) le temps de s’adapter à ces changements.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"prévu","english":"planned","correct":false},
      {"text":"apportées","english":"made","correct":false},
      {"text":"auront eus","english":"will have had (wrong agreement)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "With avoir, the participle agrees only with a direct object placed before it.",
    "explanation": "The direct object « le temps » comes after the verb, so eu does not agree: « auront eu »."
  },
  {
    "passage": "Le représentant ministériel en Europe doit prémouvoir (1) et administrer conjointement (2) avec le représentant de la CE (Communauté européenne) et le directeur des Affaires ministérielles et internationales, un programme d’assistance technique pour les pays émergents (3).",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"prémouvoir","english":"promote (misspelled)","correct":true},
      {"text":"conjointement","english":"jointly","correct":false},
      {"text":"émergents","english":"emerging","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Check the spelling of the verb meaning “to promote.”",
    "explanation": "« Prémouvoir » does not exist. The verb is promouvoir (to promote)."
  },
  {
    "passage": "Le calendrier du plan de dotation (1) de la Direction générale vient d’être mis à jour (2) sur l’intranet. Si vous avez des questions à cette sujet (3), veuillez communiquer avec Mme Pigeon au Service des ressources humaines.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"plan de dotation","english":"staffing plan","correct":false},
      {"text":"mis à jour","english":"updated","correct":false},
      {"text":"à cette sujet","english":"on this subject (wrong gender)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Is sujet masculine or feminine?",
    "explanation": "Sujet is masculine, so the demonstrative is ce: « à ce sujet »."
  },
  {
    "prompt": "Comment le problème ____________?",
    "choices": [
      {"text":"s’est-il résolu","english":"was it solved","correct":true},
      {"text":"s’est-il travaillé","english":"was it worked (no sense)","correct":false},
      {"text":"s’est-elle résolue","english":"was it solved (wrong gender)","correct":false},
      {"text":"s’est-il résolvé","english":"(wrong participle)","correct":false}
    ],
    "hint": "Problème is masculine. What is the participle of résoudre?",
    "explanation": "The participle of résoudre is résolu, and problème is masculine, so: « s’est-il résolu »."
  },
  {
    "prompt": "Nous vous invitons ____________ ces services en tout temps.",
    "choices": [
      {"text":"à prévaloir sur","english":"to prevail over","correct":false},
      {"text":"à vous prévaloir de","english":"to take advantage of","correct":true},
      {"text":"à vous valoir","english":"to earn yourselves","correct":false},
      {"text":"à te prévaloir de","english":"to take advantage of (tu form)","correct":false}
    ],
    "hint": "Which verb means “to take advantage of,” and which pronoun matches vous?",
    "explanation": "« Se prévaloir de » means “to take advantage of,” and the pronoun must match vous: « Nous vous invitons à vous prévaloir de »."
  },
  {
    "prompt": "Nous avons dû prendre la décision ____________.",
    "choices": [
      {"text":"sur-le-champ","english":"on the spot","correct":true},
      {"text":"dans-le-champ","english":"in the field","correct":false},
      {"text":"avec le champ","english":"with the field","correct":false},
      {"text":"pour le champ","english":"for the field","correct":false}
    ],
    "hint": "Which expression means “immediately”?",
    "explanation": "« Sur-le-champ » means “on the spot, immediately.” The other phrases make no sense here."
  },
  {
    "prompt": "C'est à vous de veiller à ce que le travail ____________ à temps.",
    "choices": [
      {"text":"termine","english":"finishes","correct":false},
      {"text":"a terminé","english":"has finished","correct":false},
      {"text":"est terminé","english":"is finished","correct":false},
      {"text":"soit terminé","english":"is finished (subjunctive)","correct":true}
    ],
    "hint": "Which mood follows « veiller à ce que »? The work is being finished (passive).",
    "explanation": "« Veiller à ce que » takes the subjunctive, and the work is finished (passive): « que le travail soit terminé »."
  },
  {
    "prompt": "Il faudra évaluer les dépenses ____________ par cette initiative.",
    "choices": [
      {"text":"encourrues","english":"incurred (misspelled)","correct":false},
      {"text":"ancourrues","english":"(not a word)","correct":false},
      {"text":"en courues","english":"(wrong spelling)","correct":false},
      {"text":"encourues","english":"incurred","correct":true}
    ],
    "hint": "The verb is encourir (to incur). How is it spelled?",
    "explanation": "The participle of encourir (to incur) is encourues, written as one word with one r."
  },
  {
    "prompt": "Pour lui, il s'agit d'une ____________ à la vie privée.",
    "choices": [
      {"text":"a teinte","english":"(wrong spelling)","correct":false},
      {"text":"atteinte","english":"invasion / breach","correct":true},
      {"text":"ateinte","english":"(misspelled)","correct":false},
      {"text":"attainte","english":"(misspelled)","correct":false}
    ],
    "hint": "Which spelling of the word meaning “breach” is correct?",
    "explanation": "« Une atteinte à la vie privée » is an invasion of privacy. Note the double t."
  },
  {
    "prompt": "____________ que je sache, nous ne sommes pas responsables de ce problème d’impression.",
    "choices": [
      {"text":"Pour","english":"For","correct":false},
      {"text":"Pour autant","english":"As far as","correct":true},
      {"text":"À ma connaissance","english":"To my knowledge (does not take « que »)","correct":false},
      {"text":"Aussi loin","english":"As far (calque)","correct":false}
    ],
    "hint": "Which phrase means “as far as I know” in correct French?",
    "explanation": "« Pour autant que je sache » means “as far as I know.” « À ma connaissance » is never followed by que, and « aussi loin que » is a calque."
  },
  {
    "prompt": "La première étape pour prévenir et ____________ la violence en milieu de travail est de comprendre les différents types d’événements qui peuvent être jugés violents. Ce n’est pas aussi facile qu’on pourrait le penser.",
    "choices": [
      {"text":"nier","english":"deny","correct":false},
      {"text":"rayer","english":"cross out","correct":false},
      {"text":"étouffer","english":"suffocate","correct":false},
      {"text":"enrayer","english":"stop / curb","correct":true}
    ],
    "hint": "Which verb means “to stop” or “to put an end to”?",
    "explanation": "Enrayer means “to curb, to stop.” Nier means “deny,” rayer means “cross out,” and étouffer means “suffocate.”"
  },
  {
    "passage": "Le Conseil du Trésor exige que (1) les ministères exercent un strict contrôle sur (2) les biens immobiliers dont (3) ils possèdent.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"que","english":"that","correct":false},
      {"text":"sur","english":"over","correct":false},
      {"text":"dont","english":"of which","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "They own what? Is that object direct or indirect?",
    "explanation": "Posséder takes a direct object (they own what?), so use que, not dont: « les biens immobiliers qu’ils possèdent »."
  },
  {
    "passage": "Lors (1) de la dernière réunion du Comité sur la santé et la sécurité au travail, Mme Labelle a déclaré que les employées et employés en poste (2) à Calgary n’iront pas (3) travailler à Whitehorse sans indemnisation financière.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"Lors","english":"During","correct":false},
      {"text":"en poste","english":"posted","correct":false},
      {"text":"n’iront pas","english":"will not go","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "« Mme Labelle a déclaré que » introduces reported speech in the past. What happens to the future tense?",
    "explanation": "In reported speech after a past verb, the future becomes the conditional: « a déclaré que les employés… n’iraient pas »."
  },
  {
    "passage": "Nous désirons vous rapeller (1) que le système est toujours en période de rodage (2) et que des bogues (3) peuvent survenir à l'occasion. N’hésitez pas à nous signaler tout problème que vous pourriez avoir pendant la mise en œuvre du système. Merci.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"rapeller","english":"remind (misspelled)","correct":true},
      {"text":"rodage","english":"breaking-in period","correct":false},
      {"text":"bogues","english":"bugs","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Check the spelling of the verb meaning “to remind.”",
    "explanation": "Rappeler has two p’s and one l. A « période de rodage » is a breaking-in period."
  },
  {
    "passage": "Les candidats qui par (1) leurs compétences et leurs aptitudes satisfont aux critères de sélection seront ensuite soumis à (2) un processus (3) intensif d’évaluation.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"qui par","english":"who by","correct":false},
      {"text":"soumis à","english":"subjected to","correct":false},
      {"text":"processus","english":"process","correct":false},
      {"text":"aucune correction","english":"no correction","correct":true}
    ],
    "hint": "Check each underlined part carefully. It is possible that nothing is wrong.",
    "explanation": "There is no error in this sentence."
  },
  {
    "passage": "Veuillez avoir l’obligeance à (1) vérifier l’exactitude des données de ce rapport. Sinon, des erreurs pourraient survenir lors de (2) sa publication, ce qui causerait un tort irréparable à la (3) réputation de l'agence.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"à","english":"to","correct":true},
      {"text":"lors de","english":"during","correct":false},
      {"text":"à la","english":"to the","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Which preposition follows « avoir l’obligeance »?",
    "explanation": "« Veuillez avoir l’obligeance de » (please be good enough to) takes de: « l’obligeance de vérifier »."
  },
  {
    "passage": "Dans le but de (1) l’évolution constante des pratiques dans le monde des affaires, nous avons jugé nécessaire de conférer (2) un plus grand pouvoir réglementaire au gouvernement en conseil (3).",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"Dans le but de","english":"With the aim of","correct":true},
      {"text":"de conférer","english":"to grant","correct":false},
      {"text":"en conseil","english":"in council","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Does this phrase express a goal or a cause?",
    "explanation": "« Dans le but de » expresses a goal. The sentence needs a cause: « Vu l’évolution constante… » (Given the constant evolution…)."
  },
  {
    "passage": "Puisque (1) les membres du personnel se sont vivement opposés aux nouvelles mesures de contrôle visant à réduire le montant (2) d’absentéisme, il a donc été décidé qu'une rencontre patronale-syndicale aurait lieu sous peu (3).",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"Puisque","english":"Since","correct":false},
      {"text":"le montant","english":"the amount","correct":true},
      {"text":"sous peu","english":"shortly","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Montant is only for amounts of money.",
    "explanation": "Montant refers only to money. For absenteeism, use taux (rate) or niveau (level): « réduire le taux d’absentéisme »."
  },
  {
    "passage": "Grâce à ce nouveau programme, les Centres de ressources humaines de la région et les organismes partenaires (1) peuvent offrir des subventions salariales temporaires (2) à des employeurs pour les inciter à engager des personnes qu'ils n'auraient probablement pas recrutées autrement. Ceci permet aux personnes sans emploi de conquérir (3) de nouvelles compétences et une expérience de travail utile.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"les organismes partenaires","english":"partner organizations","correct":false},
      {"text":"subventions salariales temporaires","english":"temporary wage subsidies","correct":false},
      {"text":"de conquérir","english":"to conquer","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Which verb means “to acquire” skills?",
    "explanation": "You acquire skills: « d’acquérir de nouvelles compétences ». Conquérir means “to conquer.”"
  },
  {
    "passage": "Vous n'êtes pas sans savoir (1) que l'édifice est un vaste ensemble comportant de nombreuses portes d'accès. Bien que (2) nos agents exercent une surveillance de tous les instants, ils ne peuvent être partout à la fois. Je vous invite donc à surveiller de près vos effets personnels. Ne laissez pas d'objets valuables (3) sans surveillance. Si quelque chose disparaît, veuillez en aviser dans les plus brefs délais l'agent des services administratifs au 613-993-0180.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"sans savoir","english":"you are surely aware","correct":false},
      {"text":"Bien que","english":"Although","correct":false},
      {"text":"d’objets valuables","english":"valuable objects (anglicism)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Which word is borrowed from English?",
    "explanation": "« Valuables » is not French. Say « objets de valeur »: « Ne laissez pas d’objets de valeur sans surveillance »."
  },
  {
    "passage": "Présentement, la base de données (1) contient seulement l'information sur les contrats attribués. Si vous désirez plus de précisions sur le contenu du présent site, vous pouvez consulter (2) l'aide en ligne. Bien que les données historiques pouvant (3) vous aider à réaliser votre étude de marché, elles ne vous permettront pas de déterminer avec exactitude les possibilités de contrat à venir.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"la base de données","english":"the database","correct":false},
      {"text":"pouvez consulter","english":"can consult","correct":false},
      {"text":"pouvant","english":"being able to (wrong form)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Which mood follows « bien que »?",
    "explanation": "« Bien que » takes the subjunctive: « Bien que les données historiques puissent vous aider »."
  },
  {
    "passage": "Je vous saurais gré (1) de porter (2) ce communiqué à l’attention de (3) votre personnel.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"saurais gré","english":"would be grateful","correct":false},
      {"text":"porter","english":"to bring","correct":false},
      {"text":"à l’attention de","english":"to the attention of","correct":false},
      {"text":"aucune correction","english":"no correction","correct":true}
    ],
    "hint": "Check each underlined part carefully. It is possible that nothing is wrong.",
    "explanation": "There is no error. « Je vous saurais gré de » is a formal way to say “I would be grateful if you would.”"
  },
  {
    "passage": "En ce qui concerne le consultant, c’est surtout à cause que (1) son manque de disponibilité que notre projet a échoué (2). Si ça ne dépendait que de moi (3), je le remplacerais par un consultant vraiment plus coopératif.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"à cause que","english":"because (wrong before a noun)","correct":true},
      {"text":"a échoué","english":"failed","correct":false},
      {"text":"que de moi","english":"only up to me","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "What do you use before a noun to say “because of”?",
    "explanation": "Before a noun, use « à cause de »: « à cause de son manque de disponibilité ». « À cause que » is not standard."
  },
  {
    "prompt": "Je serai absent du bureau ____________.",
    "choices": [
      {"text":"Mardi prochain","english":"next Tuesday (capitalized)","correct":false},
      {"text":"Jeudi","english":"Thursday (capitalized)","correct":false},
      {"text":"mardi dernier","english":"last Tuesday","correct":false},
      {"text":"mardi prochain","english":"next Tuesday","correct":true}
    ],
    "hint": "The verb is in the future. Are days of the week capitalized in French?",
    "explanation": "Days of the week are not capitalized in French, and the future verb needs a future time marker: « mardi prochain »."
  },
  {
    "prompt": "Les personnes ____________ peuvent s’inscrire en ligne.",
    "choices": [
      {"text":"intéressantes","english":"interesting","correct":false},
      {"text":"intéressées","english":"interested","correct":true},
      {"text":"qui s’intéressent","english":"who are interested (needs « à »)","correct":false},
      {"text":"d’intérêt","english":"of interest","correct":false}
    ],
    "hint": "Interesting or interested?",
    "explanation": "Intéressé means “interested” and intéressant means “interesting”: « Les personnes intéressées ». « S’intéresser » would need à."
  },
  {
    "prompt": "Veuillez me faire savoir si vous ____________ de participer à cet événement.",
    "choices": [
      {"text":"voulez","english":"want","correct":false},
      {"text":"avez l’intention","english":"intend","correct":true},
      {"text":"pensez","english":"think","correct":false},
      {"text":"vous planifiez","english":"plan yourselves (no sense)","correct":false}
    ],
    "hint": "The blank is followed by « de participer ». Which verb takes de?",
    "explanation": "« Avoir l’intention de » (to intend to) takes de. Vouloir and penser take no de here: « si vous voulez participer »."
  },
  {
    "prompt": "____________ de la traduction ou de la révision des publications?",
    "choices": [
      {"text":"Votre responsabilité","english":"Your responsibility","correct":false},
      {"text":"Est-ce que vous occupez","english":"Do you occupy (missing pronoun)","correct":false},
      {"text":"Êtes-vous responsable","english":"Are you responsible","correct":true},
      {"text":"Occupez-vous","english":"Do you occupy (missing pronoun)","correct":false}
    ],
    "hint": "The answer needs a verb that works with « de la traduction ».",
    "explanation": "« Êtes-vous responsable de » means “Are you responsible for.” « S’occuper de » would need a second vous: « Vous occupez-vous de »."
  },
  {
    "prompt": "Il ____________ avec nous depuis cinq ans.",
    "choices": [
      {"text":"a travaillé","english":"has worked","correct":false},
      {"text":"avait travaillé","english":"had worked","correct":false},
      {"text":"travailles","english":"work (tu form)","correct":false},
      {"text":"travaille","english":"has been working","correct":true}
    ],
    "hint": "English “has been working… for five years” becomes which tense in French with depuis?",
    "explanation": "With depuis, an action still going on uses the present: « Il travaille avec nous depuis cinq ans » (He has been working with us for five years)."
  },
  {
    "prompt": "Nous ____________ une réunion à 14 h 30 demain.",
    "choices": [
      {"text":"auront","english":"will have (wrong subject)","correct":false},
      {"text":"avons eu","english":"had","correct":false},
      {"text":"allons","english":"are going (missing « à »)","correct":false},
      {"text":"avons","english":"have","correct":true}
    ],
    "hint": "French, like English, can use the present for a scheduled event tomorrow.",
    "explanation": "The present can express a scheduled future event: « Nous avons une réunion demain ». « Auront » does not match nous, and a past tense clashes with demain."
  },
  {
    "prompt": "Cet accord ____________ dès le mois prochain.",
    "choices": [
      {"text":"sera de rigueur","english":"will be mandatory","correct":false},
      {"text":"entrera en vigueur","english":"will come into force","correct":true},
      {"text":"est effectivement","english":"is actually","correct":false},
      {"text":"est entré en vigueur","english":"came into force","correct":false}
    ],
    "hint": "Which expression means “to come into force,” and which tense fits « dès le mois prochain »?",
    "explanation": "« Entrer en vigueur » means “to come into force,” and next month needs the future: « entrera en vigueur »."
  },
  {
    "prompt": "Cela dépend ____________ poste que vous occupez.",
    "choices": [
      {"text":"du","english":"on the","correct":true},
      {"text":"le","english":"the","correct":false},
      {"text":"sur le","english":"on the (calque)","correct":false},
      {"text":"de","english":"on (missing article)","correct":false}
    ],
    "hint": "To depend on = « dépendre ___ ». Does poste need an article?",
    "explanation": "Dépendre takes de, and poste needs the article le: de + le = du. « Cela dépend du poste »."
  },
  {
    "prompt": "____________ travaillez-vous dans cette division?",
    "choices": [
      {"text":"Ça fait comment de temps","english":"(wrong expression)","correct":false},
      {"text":"Pour combien","english":"For how much","correct":false},
      {"text":"Depuis combien de temps","english":"How long (have you been)","correct":true},
      {"text":"Depuis longtemps","english":"For a long time","correct":false}
    ],
    "hint": "You are asking how long someone has been working there.",
    "explanation": "« Depuis combien de temps travaillez-vous ici? » means “How long have you been working here?” « Depuis longtemps » is an answer, not a question."
  },
  {
    "prompt": "Consultez la liste en annexe ____________.",
    "choices": [
      {"text":"pour besoin","english":"(not an expression)","correct":false},
      {"text":"par besoin","english":"(not an expression)","correct":false},
      {"text":"au besoin","english":"if needed","correct":true},
      {"text":"de besoin","english":"(not an expression)","correct":false}
    ],
    "hint": "Which expression means “as needed”?",
    "explanation": "« Au besoin » means “if necessary, as needed.” The other forms do not exist."
  },
  {
    "passage": "Les fonctionnaires de tous niveaux (1) sont admissibles (2) à ce prix et les mises en candidature doivent présenter (3) par courriel.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"de tous niveaux","english":"of all levels","correct":false},
      {"text":"admissibles","english":"eligible","correct":false},
      {"text":"présenter","english":"present (wrong voice)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Do the nominations present something, or are they presented?",
    "explanation": "The nominations are presented by someone, so use the passive: « doivent être présentées par courriel »."
  },
  {
    "passage": "Nous avons concentré nos (1) efforts sur l’affectation de fonds correspondant aux analyses de cas qui ont été élaborées (2) en janvier. Je sais que la rédaction des propositions pour ses (3) analyses de cas a nécessité beaucoup de travail.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"nos","english":"our","correct":false},
      {"text":"ont été élaborées","english":"were developed","correct":false},
      {"text":"ses","english":"his/her (wrong word)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Ses or ces? Possessive or demonstrative?",
    "explanation": "The sentence means “these case analyses,” so use the demonstrative ces, not the possessive ses."
  },
  {
    "passage": "Le comité reconnaît (1) l’engagement admirable des fonctionnaires et veux (2) vous remercier (3) de votre contribution.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"reconnaît","english":"recognizes","correct":false},
      {"text":"veux","english":"want (wrong ending)","correct":true},
      {"text":"remercier","english":"thank","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "What is the subject of vouloir? Check the ending.",
    "explanation": "The subject is « le comité » (il), so: « veut »."
  },
  {
    "passage": "Dans cet (1) édifice, le service de la rémunération (2) se trouve au 21e plancher (3).",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"cet","english":"this","correct":false},
      {"text":"rémunération","english":"pay","correct":false},
      {"text":"21e plancher","english":"21st floor (calque)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "How do you say the floor of a building in French?",
    "explanation": "For the floor of a building, French uses étage: « au 21e étage ». Plancher is the floor surface."
  },
  {
    "passage": "Les personnes intéressées par cette position (1) voudront bien nous faire parvenir leur (2) curriculum vitae dès que possible (3).",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"par cette position","english":"in this position (false friend)","correct":true},
      {"text":"leur","english":"their","correct":false},
      {"text":"dès que possible","english":"as soon as possible","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Which word is a false friend for a job?",
    "explanation": "Position is a false friend here. A job is a poste: « intéressées par ce poste »."
  },
  {
    "prompt": "Vous pouvez ____________ par Internet à l’adresse www.tests_de_langue.com.",
    "choices": [
      {"text":"vous inscrivez","english":"register (conjugated)","correct":false},
      {"text":"s’inscrire","english":"register (wrong pronoun)","correct":false},
      {"text":"vous inscrire","english":"register yourself","correct":true},
      {"text":"inscrire","english":"register (something)","correct":false}
    ],
    "hint": "After pouvoir, use an infinitive. Does the reflexive pronoun match vous?",
    "explanation": "After pouvoir, use the infinitive, with a pronoun matching vous: « Vous pouvez vous inscrire »."
  },
  {
    "prompt": "Si vous ____________ d’un comité de ce type, veuillez communiquer avec moi.",
    "choices": [
      {"text":"faites partir","english":"(wrong verb)","correct":false},
      {"text":"faites part","english":"inform","correct":false},
      {"text":"participez","english":"participate (needs « à »)","correct":false},
      {"text":"faites partie","english":"are part of","correct":true}
    ],
    "hint": "Which expression means “to be part of”?",
    "explanation": "« Faire partie de » means “to be part of.” « Faire part de » means “to announce,” and participer needs à."
  },
  {
    "prompt": "Pourriez-vous ____________ ces dossiers, s’il vous plaît?",
    "choices": [
      {"text":"classer","english":"file","correct":true},
      {"text":"classifier","english":"classify (security)","correct":false},
      {"text":"classeuriser","english":"(not a word)","correct":false},
      {"text":"insérer","english":"insert","correct":false}
    ],
    "hint": "Which verb means “to file” documents?",
    "explanation": "Classer means “to file.” In government, classifier usually means assigning a security level, and « classeuriser » does not exist."
  },
  {
    "prompt": "____________ que chaque stagiaire a bien reçu une vignette de stationnement.",
    "choices": [
      {"text":"Veillez","english":"Make sure (needs « à ce que »)","correct":false},
      {"text":"Veuillez","english":"Please (needs an infinitive)","correct":false},
      {"text":"Assurez-vous","english":"Make sure","correct":true},
      {"text":"Faites sûr","english":"(calque of “make sure”)","correct":false}
    ],
    "hint": "Which expression can be followed directly by que?",
    "explanation": "« Assurez-vous que » means “Make sure that.” « Veillez » would need « à ce que », « veuillez » needs an infinitive, and « faites sûr » is a calque."
  },
  {
    "prompt": "Quant à moi, j’aimerais vous signaler que je suis intéressé ____________.",
    "choices": [
      {"text":"par ce poste","english":"in this position","correct":true},
      {"text":"dans ce poste","english":"in this position (wrong preposition)","correct":false},
      {"text":"en ce poste","english":"(wrong preposition)","correct":false},
      {"text":"de ce poste","english":"(wrong preposition)","correct":false}
    ],
    "hint": "Which preposition follows intéressé?",
    "explanation": "The expression is « être intéressé par quelque chose »: « intéressé par ce poste »."
  },
  {
    "prompt": "J’ai le plaisir de vous annoncer que Pierre Grenier, ____________ avec nous depuis l’hiver dernier, a accepté de rester jusqu’à la fin de l’année financière.",
    "choices": [
      {"text":"qui a travaillé","english":"who worked","correct":false},
      {"text":"qui travaille","english":"who has been working","correct":true},
      {"text":"qui avait travaillé","english":"who had worked","correct":false},
      {"text":"que travaille","english":"(wrong pronoun)","correct":false}
    ],
    "hint": "Pierre still works there. Which tense expresses “has been working since”?",
    "explanation": "An action that continues uses the present with depuis, and the subject pronoun is qui: « qui travaille avec nous depuis l’hiver dernier »."
  },
  {
    "prompt": "Nous sommes heureux d'annoncer que la première séance, ____________ il y a deux semaines, a été une réussite.",
    "choices": [
      {"text":"qui se tient","english":"which is held","correct":false},
      {"text":"qui a eu lieu","english":"which took place","correct":true},
      {"text":"qui aura lieu","english":"which will take place","correct":false},
      {"text":"qui se tenu","english":"(missing auxiliary)","correct":false}
    ],
    "hint": "« Il y a deux semaines » points to the past.",
    "explanation": "« Il y a deux semaines » (two weeks ago) needs a past tense: « qui a eu lieu »."
  },
  {
    "prompt": "Veuillez ____________ d’envoyer des cartes de Noël électroniques à vos collègues, cela surcharge inutilement le réseau.",
    "choices": [
      {"text":"freiner","english":"brake","correct":false},
      {"text":"cessé","english":"stopped (participle)","correct":false},
      {"text":"ne pas","english":"not","correct":false},
      {"text":"vous abstenir","english":"refrain","correct":true}
    ],
    "hint": "The blank comes before « d’envoyer ». Which verb takes de?",
    "explanation": "« S’abstenir de » means “to refrain from,” and after veuillez use the infinitive: « Veuillez vous abstenir d’envoyer »."
  },
  {
    "prompt": "Nous désirons rappeler ____________ qui n'ont pas encore eu l'occasion de répondre au sondage que la date limite pour le faire est le 15 de ce mois.",
    "choices": [
      {"text":"sur les membres du personnel","english":"on the staff","correct":false},
      {"text":"les membres du personnel","english":"the staff","correct":false},
      {"text":"aux membres du personnel","english":"to the staff","correct":true},
      {"text":"des membres du personnel","english":"of the staff","correct":false}
    ],
    "hint": "You remind something « à quelqu’un ».",
    "explanation": "« Rappeler quelque chose à quelqu’un » needs à, and à + les = aux: « rappeler aux membres du personnel »."
  },
  {
    "prompt": "Afin de respecter l’échéance du 29 mars, les spécialistes ____________ aux demandes de renseignements qu’entre 13 h et 16 h.",
    "choices": [
      {"text":"répondront seulement","english":"will only respond","correct":false},
      {"text":"ne répondront","english":"will (only) respond","correct":true},
      {"text":"ne répondront pas","english":"will not respond","correct":false},
      {"text":"répondront","english":"will respond","correct":false}
    ],
    "hint": "The sentence has « qu’entre 13 h et 16 h ». Which structure means “only”?",
    "explanation": "« Ne… que » means “only,” so use ne without pas or seulement: « ne répondront qu’entre 13 h et 16 h »."
  },
  {
    "prompt": "Vous prenez ____________ vous avez besoin dans le classeur bleu.",
    "choices": [
      {"text":"qui","english":"who","correct":false},
      {"text":"que","english":"that","correct":false},
      {"text":"ce que","english":"what","correct":false},
      {"text":"ce dont","english":"what (needs « de »)","correct":true}
    ],
    "hint": "Avoir besoin takes de. Which relative pronoun replaces de?",
    "explanation": "« Avoir besoin de » needs dont, and ce because the thing is not named: « ce dont vous avez besoin »."
  },
  {
    "prompt": "Il entre souvent dans mon bureau sans ____________.",
    "choices": [
      {"text":"frappant","english":"knocking (participle)","correct":false},
      {"text":"frappe","english":"strike (noun)","correct":false},
      {"text":"frapper","english":"knock","correct":true},
      {"text":"frappeur","english":"batter (noun)","correct":false}
    ],
    "hint": "After sans, what verb form do you need?",
    "explanation": "After a preposition other than en, use the infinitive: « sans frapper » (without knocking)."
  },
  {
    "prompt": "Il faudrait que le bruit cesse, ça ____________ de travailler.",
    "choices": [
      {"text":"me pêche","english":"fishes for me","correct":false},
      {"text":"m’empêche","english":"prevents me","correct":true},
      {"text":"me prévient","english":"warns me","correct":false},
      {"text":"me prévoit","english":"foresees for me","correct":false}
    ],
    "hint": "Which verb means “to prevent”?",
    "explanation": "Empêcher means “to prevent”: « ça m’empêche de travailler ». Prévenir is a false friend meaning “to warn.”"
  },
  {
    "prompt": "Aussitôt que vous arriverez au bureau, allez dire à mon collègue ____________.",
    "choices": [
      {"text":"de m’attendre","english":"to wait for me","correct":true},
      {"text":"d’attendre pour moi","english":"to wait for me (calque)","correct":false},
      {"text":"de moi attendre","english":"(wrong pronoun order)","correct":false},
      {"text":"d’attendre moi","english":"(wrong pronoun)","correct":false}
    ],
    "hint": "Where does the object pronoun go with an infinitive?",
    "explanation": "The object pronoun me goes before the infinitive: « de m’attendre ». « Attendre pour moi » is a calque of “wait for me.”"
  },
  {
    "prompt": "Saviez-vous qu’elle ____________.",
    "choices": [
      {"text":"a résigné","english":"resigned oneself (false friend)","correct":false},
      {"text":"avait résigné","english":"had resigned oneself (false friend)","correct":false},
      {"text":"était démissionnée","english":"(wrong auxiliary)","correct":false},
      {"text":"avait démissionné","english":"had resigned","correct":true}
    ],
    "hint": "How do you say “to resign” from a job?",
    "explanation": "Démissionner means to resign from a job and takes avoir: « avait démissionné ». « Résigner » is a false friend."
  },
  {
    "prompt": "As-tu appris la nouvelle ____________ de Paula comme directrice intérimaire.",
    "choices": [
      {"text":"de l’appointement","english":"of the stipend (false friend)","correct":false},
      {"text":"de la nomination","english":"of the appointment","correct":true},
      {"text":"du rendez-vous","english":"of the meeting","correct":false},
      {"text":"de la dénomination","english":"of the naming","correct":false}
    ],
    "hint": "Which word means a job appointment?",
    "explanation": "Nomination is an appointment to a position. Appointement is a false friend, and rendez-vous is a meeting."
  },
  {
    "passage": "Les quelque (1) plaintes reçues cette année ont été traitées (2) ou sont sur le point de (3) l'être.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"quelque","english":"few (wrong agreement)","correct":true},
      {"text":"ont été traitées","english":"have been handled","correct":false},
      {"text":"sur le point de","english":"about to","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Does quelque agree with plaintes?",
    "explanation": "Here quelque means “few” and agrees with the plural noun: « Les quelques plaintes »."
  },
  {
    "passage": "L’actuel (1) message a pour but de vous informer (2) que la politique sur la sécurité est maintenant affichée (3) sur notre site Web.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"L’actuel","english":"The current (wrong word)","correct":true},
      {"text":"informer","english":"inform","correct":false},
      {"text":"affichée","english":"posted","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Which standard phrase means “This message” in formal correspondence?",
    "explanation": "Formal letters say « Le présent message a pour but de » (The purpose of this message is to). « L’actuel message » is not used."
  },
  {
    "passage": "Nous encourageons (1) les membres du personnel à consulter les organismes communitaires (2) et les médias locaux pour voir les événements prévus dans leur région afin de commémorer (3) cette journée importante.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"encourageons","english":"encourage","correct":false},
      {"text":"communitaires","english":"community (misspelled)","correct":true},
      {"text":"commémorer","english":"commemorate","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Check the spelling of the word meaning “community.”",
    "explanation": "The correct spelling is communautaires."
  },
  {
    "passage": "Un comité de sélection pourra étudier (1) une candidature à un processus de dotation envoyée au-delà de la date limite pourvu qu’il (2) n’ait pas terminé l’évaluation les (3) autres candidatures.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"étudier","english":"consider","correct":false},
      {"text":"pourvu qu’il","english":"provided that it","correct":false},
      {"text":"les","english":"the (missing « de »)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "« L’évaluation ___ autres candidatures »: what links the two nouns?",
    "explanation": "You need de between the nouns, and de + les = des: « l’évaluation des autres candidatures »."
  },
  {
    "passage": "Lors de (1) cette conférence, on organisera (2) des discussions de groupes et des ateliers traitent (3) de divers sujets tels que le recrutement et la formation du personnel.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"Lors de","english":"During","correct":false},
      {"text":"organisera","english":"will organize","correct":false},
      {"text":"traitent","english":"deal with (conjugated)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "The workshops are “dealing with” topics. Which verb form describes a noun?",
    "explanation": "Use the present participle traitant (dealing with), not the conjugated verb traitent: « des ateliers traitant de divers sujets »."
  },
  {
    "passage": "Le poste (1) qu’elle a obtenu comprend beaucoup plus des (2) responsabilités que le précédent. Elle devra suivre (3) une formation pendant deux mois.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"Le poste","english":"The position","correct":false},
      {"text":"plus des","english":"more (wrong form)","correct":true},
      {"text":"suivre","english":"take","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "With a noun, comparisons use « plus ___ ».",
    "explanation": "Comparisons with a noun always use de: « beaucoup plus de responsabilités » (also « autant de », « moins de »)."
  },
  {
    "passage": "De pair (1) avec les valeurs en dotation que notre organisation s’est engager (2) à protéger ainsi que les notions de service et de qualité qui sont enracinées dans nos pratiques, les nouvelles valeurs nous aideront (3) à atteindre nos objectifs.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"De pair","english":"Along with","correct":false},
      {"text":"s’est engager","english":"committed (wrong form)","correct":true},
      {"text":"aideront","english":"will help","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "In a compound tense with être, what form does the verb take, and does it agree?",
    "explanation": "After être you need a past participle that agrees with organisation (feminine): « notre organisation s’est engagée »."
  },
  {
    "passage": "Les trois primes accordées cette année soulignent (1) les contributions remarquables que (2) le Ministère a apportées (3) et continuera d’apporter.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"soulignent","english":"highlight","correct":false},
      {"text":"que","english":"that","correct":false},
      {"text":"a apportées","english":"has made (feminine plural)","correct":false},
      {"text":"aucune correction","english":"no correction","correct":true}
    ],
    "hint": "Check each underlined part carefully. It is possible that nothing is wrong.",
    "explanation": "There is no error. Apportées agrees with « que » (the contributions), which comes before the verb."
  },
  {
    "passage": "En réponse à (1) votre courriel de ce matin, la réunion du groupe de travail aura lieu (2) le dernier lundi (3) de chaque mois.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"En réponse à","english":"In response to","correct":false},
      {"text":"aura lieu","english":"will take place","correct":false},
      {"text":"lundi","english":"Monday","correct":false},
      {"text":"aucune correction","english":"no correction","correct":true}
    ],
    "hint": "Check each underlined part carefully. It is possible that nothing is wrong.",
    "explanation": "There is no error in this sentence. Days of the week are not capitalized."
  },
  {
    "passage": "Si vous pourriez (1) me transmettre l’information le plus rapidement possible (2), je vous en (3) serais reconnaissante.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"pourriez","english":"could (conditional)","correct":true},
      {"text":"le plus rapidement possible","english":"as quickly as possible","correct":false},
      {"text":"en","english":"of it","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Which tenses go with si in a hypothesis?",
    "explanation": "After si, never use the conditional. Use si + imparfait, then conditional: « Si vous pouviez…, je vous en serais reconnaissante »."
  },
  {
    "passage": "Dans la mesure du possible (1), nous ferons effectuer les travaux le soir afin que (2) vous aillez (3) accès à votre poste de travail pendant la journée.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"Dans la mesure du possible","english":"As far as possible","correct":false},
      {"text":"afin que","english":"so that","correct":false},
      {"text":"aillez","english":"have (misspelled subjunctive)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Afin que takes the subjunctive. Check the spelling.",
    "explanation": "The subjunctive of avoir for vous is ayez: « afin que vous ayez accès »."
  },
  {
    "passage": "Veillez (1) à ce que tout le personnel reçoive une trousse d’information avant la réunion. Elle est essentiel (2) pour y (3) participer.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"Veillez","english":"Make sure","correct":false},
      {"text":"essentiel","english":"essential (masculine)","correct":true},
      {"text":"y","english":"there","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Elle refers to trousse. Does the adjective agree?",
    "explanation": "Elle stands for trousse (kit), which is feminine: « Elle est essentielle »."
  },
  {
    "passage": "Un représentant de la Commission de la fonction publique était présent à la réunion, et le comité l’a proposé (1) d’expliquer la position (2) de son ministère sur les nominations intérimaires au sein (3) de la fonction publique fédérale.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"l’a proposé","english":"proposed it (wrong pronoun)","correct":true},
      {"text":"position","english":"position","correct":false},
      {"text":"au sein","english":"within","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "You propose something « à quelqu’un ». Which pronoun do you need?",
    "explanation": "« Proposer à quelqu’un de faire » needs the indirect pronoun lui: « le comité lui a proposé d’expliquer »."
  },
  {
    "prompt": "Je vous demanderais donc ____________ que vos messages d'accueil téléphonique soient en français et en anglais.",
    "choices": [
      {"text":"de veiller à ce","english":"to make sure","correct":true},
      {"text":"d’assurer","english":"to assure (needs « vous »)","correct":false},
      {"text":"vérifier","english":"check (missing « de »)","correct":false},
      {"text":"de soyez certain","english":"(not an expression)","correct":false}
    ],
    "hint": "The blank comes before « que vos messages… soient ». Which expression takes « ce que » + subjunctive?",
    "explanation": "« Veiller à ce que » means “to make sure that” and takes the subjunctive: « de veiller à ce que vos messages soient »."
  },
  {
    "prompt": "Je profite de l’occasion ____________ tous ceux et celles qui ont déjà répondu au sondage.",
    "choices": [
      {"text":"pour remercier","english":"to thank","correct":true},
      {"text":"à remercier","english":"(wrong preposition)","correct":false},
      {"text":"de remercier","english":"(wrong preposition)","correct":false},
      {"text":"remercier","english":"(missing preposition)","correct":false}
    ],
    "hint": "Which preposition follows « profiter de l’occasion »?",
    "explanation": "« Profiter de l’occasion pour » + infinitive: « Je profite de l’occasion pour remercier »."
  },
  {
    "prompt": "Veuillez ____________ de tous les désagréments que pourrait vous avoir occasionnés cette coupure de courant.",
    "choices": [
      {"text":"vous excusez","english":"excuse yourselves (no sense)","correct":false},
      {"text":"nous excusons","english":"we excuse (conjugated)","correct":false},
      {"text":"excuser","english":"excuse (missing object)","correct":false},
      {"text":"nous excuser","english":"excuse us","correct":true}
    ],
    "hint": "Veuillez + infinitive. Who should be excused?",
    "explanation": "After veuillez use the infinitive, and excuser needs an object: « Veuillez nous excuser » (Please excuse us)."
  },
  {
    "prompt": "La licence spécifie ____________ de faire une copie de ce DVD pour un usage interne seulement.",
    "choices": [
      {"text":"que nous autorisons","english":"that we authorize (needs « à »)","correct":false},
      {"text":"que veuillez","english":"that please (no sense)","correct":false},
      {"text":"qu’il est permis","english":"that it is permitted","correct":true},
      {"text":"qu’il faut","english":"that it is necessary (no « de »)","correct":false}
    ],
    "hint": "The blank is followed by « de faire une copie ». Which expression takes de?",
    "explanation": "« Il est permis de » means “it is permitted to.” Autoriser takes à, and « il faut » takes no de."
  },
  {
    "prompt": "____________ ce document puisse vous aider dans vos recherches, vous devriez également consulter notre site Web.",
    "choices": [
      {"text":"Bien que","english":"Although","correct":true},
      {"text":"Toutefois","english":"However","correct":false},
      {"text":"Pourtant","english":"Yet","correct":false},
      {"text":"Pourvu que","english":"Provided that","correct":false}
    ],
    "hint": "The next verb is puisse (subjunctive). Which conjunction means “although”?",
    "explanation": "« Bien que » (although) takes the subjunctive: « Bien que ce document puisse vous aider ». « Pourvu que » means “provided that.”"
  },
  {
    "prompt": "Les personnes désirant se prévaloir d’un tel congé ____________ de consulter le site intranet, qui leur fournira l'ensemble des lignes directrices.",
    "choices": [
      {"text":"sont demandées","english":"are asked (calque)","correct":false},
      {"text":"se demandent","english":"wonder","correct":false},
      {"text":"veuillez","english":"please (imperative)","correct":false},
      {"text":"sont priées","english":"are asked","correct":true}
    ],
    "hint": "Which formal expression means “are asked to”?",
    "explanation": "« Être prié de » means “to be asked to”: « sont priées de consulter ». « Sont demandées » is a calque of the English passive."
  },
  {
    "prompt": "Si tu veux mon avis, tu ferais bien mieux ____________ le nouvel employé occasionnel. Il n’a pas l’air de travailler toutes les heures qu’il devrait.",
    "choices": [
      {"text":"de garder une oreille sur","english":"(calque)","correct":false},
      {"text":"d’avoir aux yeux","english":"(not an expression)","correct":false},
      {"text":"d’avoir à l’œil","english":"to keep an eye on","correct":true},
      {"text":"de garder les yeux sur","english":"to keep eyes on (calque)","correct":false}
    ],
    "hint": "Which French idiom means “to keep an eye on someone”?",
    "explanation": "« Avoir quelqu’un à l’œil » means “to keep an eye on someone”: « tu ferais bien mieux d’avoir à l’œil le nouvel employé »."
  },
  {
    "prompt": "À la lumière d’un processus exhaustif de consultation et de recherche, nous en sommes actuellement à transformer nos activités et nos façons de faire dans le but de mieux répondre aux besoins d’apprentissage actuels et futurs de la fonction publique. Au cours des prochaines semaines, nous ____________ l'efficacité de nos programmes de formation aussi bien à l’interne qu’à l’externe.",
    "choices": [
      {"text":"avons dû évaluer","english":"had to assess","correct":false},
      {"text":"devions évaluer","english":"were to assess","correct":false},
      {"text":"devrons évaluer","english":"will need to assess","correct":true},
      {"text":"évaluerions","english":"would assess","correct":false}
    ],
    "hint": "« Au cours des prochaines semaines » points to the future.",
    "explanation": "The action is in the coming weeks, so use the future: « nous devrons évaluer » (we will need to assess)."
  },
  {
    "passage": "Le Ministère doit (1) d’améliorer son recrutement en ressources humaines (2), sinon une grave pénurie de main-d'œuvre (3) nous guette.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"doit","english":"must (missing « se »)","correct":true},
      {"text":"ressources humaines","english":"human resources","correct":false},
      {"text":"main-d’œuvre","english":"labour","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Devoir followed by de must be used in a special form.",
    "explanation": "Followed by de, devoir becomes pronominal: « Le Ministère se doit d’améliorer » (is duty-bound to)."
  },
  {
    "passage": "Afin que (1) le personnel soit au courrant (2) de tous les programmes dont (3) il peut bénéficier, nous vous invitons à consulter la nouvelle page Web du Service de la formation et du perfectionnement.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"Afin que","english":"So that","correct":false},
      {"text":"courrant","english":"informed (misspelled)","correct":true},
      {"text":"dont","english":"of which","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Check the spelling in « être au courant de ».",
    "explanation": "Courant has one r: « au courant de » (informed about)."
  },
  {
    "passage": "J’ai le plaisir de vous faire par (1) de la nomination de Serge Courchesne au poste de directeur exécutif. M. Courchesne a une vaste expérience qu'il saura mettre à profit (2) dans son nouveau poste au sein du ministère. Je sais que je peux compter sur vous pour accueillir le nouveau Directeur exécutif et l'assurer (3) de votre collaboration.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"faire par","english":"inform (misspelled)","correct":true},
      {"text":"mettre à profit","english":"make the most of","correct":false},
      {"text":"l’assurer","english":"assure him","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Check the spelling in « faire ___ de quelque chose ».",
    "explanation": "The expression is « faire part de » (to inform of), with a t: « vous faire part de la nomination »."
  },
  {
    "passage": "M. Cottler est titulaire (1) d'un baccalauréat en philosophie de l'Université de Toronto. Il détient un diplôme en éducation du Western College of Education et un autre en administration publique de l'Université Laval. Il est entré au service de la fonction publique fédérale en 1995 et il a acquis (2) depuis, dans les divers postes qu'il ait occupés (3), une solide expérience en gestion de personnel.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"titulaire","english":"holder","correct":false},
      {"text":"a acquis","english":"has acquired","correct":false},
      {"text":"qu’il ait occupés","english":"that he held (wrong mood)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Does anything here require the subjunctive?",
    "explanation": "Nothing requires the subjunctive, so use the indicative: « les divers postes qu’il a occupés »."
  },
  {
    "passage": "J'ai été nommée, à titre intermédiaire (1), pour assumer les fonctions de chef du Service des ressources humaines. J'espère être en mesure de vous fournir une aide efficace dans la mise en œuvre (2) de chacun de vos projets. Je souhaite également prendre les décisions appropriées pour le bon fonctionnement du Service et la promotion (3) de ses activités.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"à titre intermédiaire","english":"intermediate (wrong word)","correct":true},
      {"text":"mise en œuvre","english":"implementation","correct":false},
      {"text":"promotion","english":"promotion","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Which expression means “acting” (in a temporary role)?",
    "explanation": "« À titre intérimaire » means “in an acting capacity.” Intermédiaire means “intermediate.”"
  },
  {
    "passage": "Lorsque vous vous présentez (1) à une entrevue de sélection, faites ressortir l'aspect positif et original de vos contributions. Attardez-vous (2) sur les solutions que vous avez contribué à apporter à différents problèmes au cours de votre carrière. Soulignez également l'influence positive que vous avez eue. Jouez vos meilleures cartes (3) et passez rapidement ou pas du tout sur vos échecs.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"vous vous présentez","english":"you go to","correct":false},
      {"text":"Attardez-vous","english":"Focus","correct":false},
      {"text":"meilleures cartes","english":"best cards","correct":false},
      {"text":"aucune correction","english":"no correction","correct":true}
    ],
    "hint": "Check each underlined part carefully. It is possible that nothing is wrong.",
    "explanation": "There is no error. « Attardez-vous » is an imperative (dwell on, focus on), not a question."
  },
  {
    "passage": "Si le gouvernement du Canada veut faire sa part pour éviter que ne survienne la destruction irrémédiable (1) de notre environnement, il faut que la révision du processus d'évaluation et d'examen en matière d'environnement débouche sur une nouvelle loi. Dans la perspective d'un développement durable (2) et d'une conservation judicieuse de nos resources naturelles (3), l'évaluation environnementale est un outil essentiel.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"irrémédiable","english":"irreparable","correct":false},
      {"text":"développement durable","english":"sustainable development","correct":false},
      {"text":"resources naturelles","english":"natural resources (misspelled)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Check the spelling of the word meaning “resources.”",
    "explanation": "Ressources takes two s’s in French."
  },
  {
    "passage": "Les zoologistes ne peuvent pas encore (1) nous dire avec exactitude combien d'espèces animales différentes se trouvent sur notre terre. On estime malgré (2) que le nombre d'espèces doit être d'environ (3) 8 700 pour les oiseaux, 4 100 pour les mammifères, 23 000 pour les poissons et 9 300 pour les reptiles et les amphibiens.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"ne peuvent pas encore","english":"cannot yet","correct":false},
      {"text":"malgré","english":"despite","correct":true},
      {"text":"doit être d’environ","english":"must be about","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Malgré needs a noun after it. What word means “however”?",
    "explanation": "Malgré (despite) must be followed by a noun. Here you need cependant or toutefois (however): « On estime cependant que »."
  },
  {
    "passage": "Nous ne sommes pas toujours conscients qu'il y a beaucoup de Canadiens parmi (1) les meilleurs scientifiques du monde. Le prix Nobel a récompensé certains de ces as (2), comme John Polanyi, Frederick Banting (il a découvert l'insuline), et Gerhard Herzberg (il a étudié le comportement des molécules dans l'espace). Un quatrième Canadien a déjà reçu le prix Nobel de la paix : c'est l'ancient (3) premier ministre Lester B. Pearson.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"parmi","english":"among","correct":false},
      {"text":"certains de ces as","english":"some of these aces","correct":false},
      {"text":"l’ancient","english":"former (misspelled)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Check the spelling of the word meaning “former.”",
    "explanation": "Ancien never ends in t: « l’ancien premier ministre » (the former prime minister)."
  },
  {
    "passage": "On a beaucoup parlé des soi-disant (1) effets nocifs de la caféine. En Amérique du Nord, les journaux l'ont associée (2) au cancer et aux problèmes cardiaques. Ces révélations ont suscité la crainte de la caféine chez de nombreux consommateurs. Les compagnies de café ont réagi en se lancant (3) dans la production de produits exempts de caféine ou en contenant peu.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"soi-disant","english":"so-called","correct":false},
      {"text":"l’ont associée","english":"associated it","correct":false},
      {"text":"en se lancant","english":"launching (missing cedilla)","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Before a, o or u, how do you keep the soft c sound?",
    "explanation": "Lançant needs a cedilla to keep the soft c sound: « en se lançant »."
  },
  {
    "passage": "Veuillez faire part à (1) votre personnel des changements qui se produiront prochainement au sein de votre section. Sachez que (2) nous ferons tout en notre pouvoir pour minimiser les conséquences négatives que de tels changements pourraient avoir sur leur bon fonctionnement (3).",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"faire part à","english":"inform","correct":false},
      {"text":"Sachez que","english":"Know that","correct":false},
      {"text":"sur leur bon fonctionnement","english":"on their proper functioning","correct":true},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "Whose functioning is meant? The section is singular.",
    "explanation": "The possessive refers to the section, which is singular: « sur son bon fonctionnement »."
  },
  {
    "passage": "En réponse à votre dernier courriel (1), je voudrais vous rappeler qu’aucune suite n’a déjà (2) été donnée à « l’affaire Joe Sherry ». Nous prévoyons nous y attaquer (3) au cours des prochains mois.",
    "prompt": "Laquelle des sections numérotées comporte une ou plusieurs erreurs? S’il n’y a pas d’erreur, choisissez « aucune correction ».",
    "choices": [
      {"text":"dernier courriel","english":"last email","correct":false},
      {"text":"déjà","english":"already","correct":true},
      {"text":"nous y attaquer","english":"tackle it","correct":false},
      {"text":"aucune correction","english":"no correction","correct":false}
    ],
    "hint": "In a negative sentence, “yet” is not déjà.",
    "explanation": "In a negative sentence, use encore (yet), not déjà: « aucune suite n’a encore été donnée »."
  }
];
