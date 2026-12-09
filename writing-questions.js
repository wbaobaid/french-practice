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
    "prompt": "Zoé s’o-ccu-pera =\"ستتكفل  = will take care of\" de traduire le rapport de recherche. Elle devrait avoir terminé jeudi. Elle nous tiendra au courant de la progression de la traduction, surtout si elle a besoin ____________ de temps.",
    "speechReplacements": {"s’o-ccu-pera":"s’occupera"," =\"ستتكفل  = will take care of\"":""},
    "choices": [
      {"text":"pour plus","english":"for more","correct":false},
      {"text":"de plus","english":"of more (after avoir besoin)","correct":true},
      {"text":"en plus","english":"extra / in addition","correct":false},
      {"text":"plus","english":"more","correct":false}
    ],
    "hint": "Identify the preposition required by « avoir besoin » before a noun or quantity.",
    "explanation": "Avoir besoin de means “to need.” Here, the expression supplies the first de, and plus de temps means “more time”: « avoir besoin de plus de temps ».",
    "promptGlosses": "Zoé~Zoé (name)|s’o-ccu-pera~will take care of|de traduire~translating|le rapport de recherche~the research report|Elle~she|devrait~should|avoir terminé~have finished|jeudi~Thursday|Elle~she|nous tiendra au courant~will keep us informed|de la progression~of the progress|de la traduction~of the translation|surtout~especially|si~if|elle~she|a besoin~needs|de temps~time"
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
  }
];
