-- ============================================================
--  SeneLearn — Contenu des 12 formations restantes
--  À exécuter APRÈS content.sql
-- ============================================================
USE senelearn;

-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Deep Learning et Réseaux de Neurones
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Deep Learning%' LIMIT 1);
INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Fondamentaux des Réseaux de Neurones',    1, 'Du perceptron au réseau multicouche : comprendre la propagation avant et la rétropropagation du gradient.'),
(@fid, 'Réseaux Convolutifs et Vision par Ordinateur', 2, 'Architecture CNN, pooling, batch normalization. Classification d\'images avec TensorFlow et Keras.'),
(@fid, 'Transformers et Applications Avancées',   3, 'Attention mechanism, BERT, GPT. Fine-tuning pour des tâches NLP et vision en contexte africain.');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Qu\'est-ce qu\'un réseau de neurones ?',
 'Découvrez l\'architecture fondamentale inspirée du cerveau humain. Cette vidéo de référence explique visuellement comment les neurones artificiels s\'organisent en couches pour apprendre des patterns complexes.',
 'video', 'https://www.youtube.com/embed/aircAruvnKk', 1, 19),

(@m1, 'La Rétropropagation du Gradient',
 '<h2>Comment un réseau apprend-il ?</h2>
<p>La rétropropagation (<strong>backpropagation</strong>) est l\'algorithme fondamental qui permet à un réseau de neurones d\'apprendre à partir de ses erreurs. C\'est le moteur de tout l\'apprentissage profond.</p>
<h3>Principe Clé</h3>
<p>L\'apprentissage se fait en deux passes :</p>
<ol>
<li><strong>Propagation avant (forward pass)</strong> : les données traversent le réseau pour produire une prédiction.</li>
<li><strong>Rétropropagation (backward pass)</strong> : l\'erreur est propagée en arrière pour ajuster les poids.</li>
</ol>
<h3>La Fonction de Perte</h3>
<p>Pour mesurer l\'erreur, on utilise une fonction de perte. Pour la classification, on utilise l\'<strong>entropie croisée</strong> :</p>
<pre><code>import tensorflow as tf

modele = tf.keras.Sequential([
    tf.keras.layers.Dense(128, activation="relu"),
    tf.keras.layers.Dense(64,  activation="relu"),
    tf.keras.layers.Dense(10,  activation="softmax")
])

modele.compile(
    optimizer="adam",
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)</code></pre>
<h3>Le Taux d\'Apprentissage</h3>
<p>Le <strong>learning rate</strong> contrôle la taille des pas lors de la descente de gradient. Un taux trop élevé fait diverger l\'entraînement ; trop faible, il converge trop lentement.</p>
<blockquote>En pratique, commencez avec <code>lr=0.001</code> (Adam) et utilisez un scheduler pour le réduire progressivement.</blockquote>',
 'texte', NULL, 2, 22),

(@m1, 'Implémenter son premier réseau avec Keras',
 '<h2>Premier Réseau de Neurones Complet</h2>
<p>Dans cette leçon pratique, nous construisons un réseau pour classifier des images de chiffres manuscrits (MNIST) — le "Hello World" du Deep Learning.</p>
<pre><code>import tensorflow as tf
import numpy as np

# Chargement des données
(X_train, y_train), (X_test, y_test) = tf.keras.datasets.mnist.load_data()

# Normalisation (pixels entre 0 et 1)
X_train = X_train.reshape(-1, 784) / 255.0
X_test  = X_test.reshape(-1, 784)  / 255.0

# Architecture
modele = tf.keras.Sequential([
    tf.keras.layers.Dense(256, activation="relu", input_shape=(784,)),
    tf.keras.layers.Dropout(0.3),
    tf.keras.layers.Dense(128, activation="relu"),
    tf.keras.layers.Dropout(0.2),
    tf.keras.layers.Dense(10,  activation="softmax")
])

# Entraînement
modele.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
historique = modele.fit(X_train, y_train, epochs=15, batch_size=128, validation_split=0.1)

# Évaluation
perte, precision = modele.evaluate(X_test, y_test)
print(f"Précision test : {precision:.2%}")</code></pre>
<h3>Résultat Attendu</h3>
<p>Avec cette architecture, vous devriez atteindre <strong>&gt; 97%</strong> de précision sur le jeu de test en moins de 15 epochs.</p>',
 'texte', NULL, 3, 25),

(@m2, 'Architecture CNN : Convolutions et Pooling',
 '<h2>Les Réseaux de Neurones Convolutifs (CNN)</h2>
<p>Les CNN sont spécialement conçus pour traiter des données ayant une structure spatiale (images, séquences). Ils exploitent les <strong>invariances locales</strong> grâce aux filtres convolutifs.</p>
<h3>Les Composantes d\'un CNN</h3>
<ul>
<li><strong>Couche de convolution</strong> : applique des filtres pour détecter des patterns (bords, textures, formes).</li>
<li><strong>Couche de pooling</strong> : réduit les dimensions spatiales en gardant l\'essentiel.</li>
<li><strong>Couche fully connected</strong> : classification finale à partir des features extraites.</li>
</ul>
<pre><code>modele_cnn = tf.keras.Sequential([
    # Bloc 1
    tf.keras.layers.Conv2D(32, (3,3), activation="relu", input_shape=(32,32,3)),
    tf.keras.layers.MaxPooling2D(2, 2),
    tf.keras.layers.BatchNormalization(),

    # Bloc 2
    tf.keras.layers.Conv2D(64, (3,3), activation="relu"),
    tf.keras.layers.MaxPooling2D(2, 2),
    tf.keras.layers.BatchNormalization(),

    # Classificateur
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(256, activation="relu"),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(10, activation="softmax")
])</code></pre>',
 'texte', NULL, 1, 28),

(@m2, 'Transfer Learning avec MobileNet',
 '<h2>Le Transfer Learning : Apprendre plus vite</h2>
<p>Former un CNN from scratch nécessite des millions d\'images. Le <strong>transfer learning</strong> permet de réutiliser un modèle pré-entraîné sur ImageNet (1.2M images) et de l\'adapter à votre problème.</p>
<h3>Application : Classification de cultures agricoles sénégalaises</h3>
<pre><code>import tensorflow as tf

# Modèle de base pré-entraîné (sans la tête de classification)
base = tf.keras.applications.MobileNetV2(
    input_shape=(224, 224, 3),
    include_top=False,
    weights="imagenet"
)
base.trainable = False  # Geler les poids

# Nouvelle tête de classification
modele = tf.keras.Sequential([
    base,
    tf.keras.layers.GlobalAveragePooling2D(),
    tf.keras.layers.Dense(128, activation="relu"),
    tf.keras.layers.Dropout(0.3),
    tf.keras.layers.Dense(5, activation="softmax")  # 5 cultures : mil, arachide, riz, maïs, sorgho
])

modele.compile(optimizer=tf.keras.optimizers.Adam(1e-3),
               loss="sparse_categorical_crossentropy", metrics=["accuracy"])</code></pre>
<blockquote>Avec seulement 500 images par classe, ce modèle atteint &gt;92% de précision en fine-tuning.</blockquote>',
 'texte', NULL, 2, 30),

(@m2, 'Projet : Détection de maladies des cultures',
 '<h2>Projet Pratique : Détection de Maladies Agricoles</h2>
<p>Dans ce projet final du module, vous allez construire un système de détection de maladies des cultures à partir de photos de feuilles — une application directement utile pour l\'agriculture sénégalaise.</p>
<h3>Pipeline Complet</h3>
<ol>
<li>Collecte et augmentation des données (rotation, flip, zoom)</li>
<li>Fine-tuning d\'EfficientNet sur vos données</li>
<li>Export du modèle en TensorFlow Lite pour mobile</li>
</ol>
<pre><code># Augmentation des données
datagen = tf.keras.preprocessing.image.ImageDataGenerator(
    rotation_range=20,
    width_shift_range=0.2,
    height_shift_range=0.2,
    horizontal_flip=True,
    zoom_range=0.15,
    validation_split=0.2
)

train_gen = datagen.flow_from_directory(
    "data/maladies_cultures/",
    target_size=(224, 224),
    batch_size=32,
    subset="training"
)

# Export mobile
converter = tf.lite.TFLiteConverter.from_keras_model(modele)
tflite_model = converter.convert()
with open("detecteur_maladies.tflite", "wb") as f:
    f.write(tflite_model)</code></pre>
<h3>Impact Potentiel</h3>
<p>Ce type d\'application, déployée sur un téléphone Android bas de gamme, peut aider des milliers d\'agriculteurs sénégalais à diagnostiquer leurs cultures sans connexion internet.</p>',
 'texte', NULL, 3, 35),

(@m3, 'L\'Architecture Transformer expliquée',
 '<h2>Attention Is All You Need</h2>
<p>En 2017, Google a publié le papier "Attention Is All You Need" qui a révolutionné le traitement du langage naturel. Le mécanisme d\'<strong>attention</strong> permet au modèle de pondérer l\'importance de chaque mot dans une séquence.</p>
<h3>Self-Attention : L\'Intuition</h3>
<p>Pour la phrase "Le président sénégalais a signé le <strong>décret</strong>", le mot "décret" doit prêter attention à "président" et "signé" pour être bien compris. Le self-attention calcule exactement ces relations.</p>
<pre><code># Formule d\'attention
# Attention(Q, K, V) = softmax(QK^T / sqrt(d_k)) × V

import numpy as np

def attention(Q, K, V):
    d_k = Q.shape[-1]
    scores = np.matmul(Q, K.T) / np.sqrt(d_k)
    weights = np.exp(scores) / np.sum(np.exp(scores), axis=-1, keepdims=True)
    return np.matmul(weights, V)</code></pre>
<h3>BERT et GPT</h3>
<ul>
<li><strong>BERT</strong> (Google) : encodeur bidirectionnel, excellent pour la compréhension du texte.</li>
<li><strong>GPT</strong> (OpenAI) : décodeur autoregressif, excellent pour la génération de texte.</li>
</ul>',
 'texte', NULL, 1, 32),

(@m3, 'Fine-tuning BERT pour le Wolof',
 '<h2>Adapter BERT aux Langues Africaines</h2>
<p>Le projet <strong>AfriBERTa</strong> et <strong>AfroXLMR</strong> sont des modèles pré-entraînés sur des textes africains incluant le wolof, le swahili et d\'autres langues. Dans cette leçon, nous les adaptons à l\'analyse de sentiment en wolof.</p>
<pre><code>from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch

# Modèle pré-entraîné sur les langues africaines
tokenizer = AutoTokenizer.from_pretrained("Davlan/afro-xlmr-mini")
modele    = AutoModelForSequenceClassification.from_pretrained(
    "Davlan/afro-xlmr-mini", num_labels=3  # positif, négatif, neutre
)

# Tokenisation d\'un texte wolof
texte  = "SeneLearn dafa baax lool !"  # "SeneLearn est vraiment bien !"
tokens = tokenizer(texte, return_tensors="pt", padding=True, truncation=True)

# Prédiction
with torch.no_grad():
    sorties = modele(**tokens)
    proba   = torch.softmax(sorties.logits, dim=1)
    classe  = torch.argmax(proba).item()

labels = {0: "Négatif", 1: "Neutre", 2: "Positif"}
print(f"Sentiment : {labels[classe]} ({proba[0][classe]:.2%})")</code></pre>
<blockquote>L\'adaptation de modèles de langage aux langues africaines est un domaine de recherche actif. Votre contribution peut avoir un impact réel sur des millions de locuteurs.</blockquote>',
 'texte', NULL, 2, 28),

(@m3, 'Construire un chatbot multilingue FR/Wolof',
 '<h2>Chatbot Sénégalais : Français et Wolof</h2>
<p>Dans ce projet final, vous combinez les techniques apprises pour créer un chatbot capable de répondre en français et en wolof — une application concrète pour le service client, la santé ou l\'éducation.</p>
<h3>Architecture du Système</h3>
<ol>
<li><strong>Détection de langue</strong> : identifier si l\'utilisateur écrit en français ou wolof.</li>
<li><strong>Compréhension d\'intention (NLU)</strong> : quel est l\'objectif de la question ?</li>
<li><strong>Génération de réponse</strong> : répondre dans la langue détectée.</li>
</ol>
<pre><code>from langdetect import detect
from transformers import pipeline

# Pipeline de question-answering
qa_pipeline = pipeline("question-answering", model="Davlan/afro-xlmr-mini")

def repondre(question, contexte):
    langue = detect(question)
    print(f"Langue détectée : {langue}")

    reponse = qa_pipeline(question=question, context=contexte)
    return reponse["answer"]

# Test
ctx = "SeneLearn est une plateforme d\'e-learning des universités sénégalaises."
print(repondre("C\'est quoi SeneLearn ?", ctx))
print(repondre("SeneLearn lan la ?", ctx))  # wolof</code></pre>',
 'texte', NULL, 3, 30);


-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Traitement du Langage Naturel (Wolof & Français)
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Langage Naturel%' LIMIT 1);
INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Fondamentaux du NLP et Prétraitement Textuel', 1, 'Tokenisation, stemming, lemmatisation. Représentation vectorielle des mots : Bag-of-Words, TF-IDF, Word2Vec.'),
(@fid, 'Classification de Texte et Analyse de Sentiment', 2, 'Naïve Bayes, SVM, LSTM pour la classification. Application à des corpus en français et wolof.'),
(@fid, 'Applications NLP pour le Contexte Sénégalais',  3, 'Construction d\'un corpus wolof, traduction automatique, et déploiement d\'un analyseur de sentiment.');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Introduction au NLP : Du texte aux vecteurs',
 '<h2>Transformer le Texte en Données Exploitables</h2>
<p>Un ordinateur ne comprend pas les mots. Le rôle du NLP est de convertir du texte brut en représentations numériques que les algorithmes peuvent traiter.</p>
<h3>Étapes du Prétraitement</h3>
<ol>
<li><strong>Tokenisation</strong> : découper le texte en tokens (mots, sous-mots).</li>
<li><strong>Normalisation</strong> : minuscules, suppression de la ponctuation.</li>
<li><strong>Suppression des stop words</strong> : "le", "la", "de", "et"…</li>
<li><strong>Stemming / Lemmatisation</strong> : réduire les mots à leur forme canonique.</li>
</ol>
<pre><code>import nltk
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
from nltk.stem.snowball import FrenchStemmer

nltk.download("punkt")
nltk.download("stopwords")

texte = "Les étudiants sénégalais apprennent le Machine Learning avec enthousiasme."

# Tokenisation
tokens = word_tokenize(texte, language="french")
print(tokens)

# Suppression stop words
stops = set(stopwords.words("french"))
tokens_nets = [t.lower() for t in tokens if t.lower() not in stops and t.isalpha()]

# Stemming
stemmer = FrenchStemmer()
tronques = [stemmer.stem(t) for t in tokens_nets]
print(tronques)</code></pre>',
 'texte', NULL, 1, 20),

(@m1, 'Word2Vec et Représentations Contextuelles',
 '<h2>Les Embeddings : Capturer le Sens des Mots</h2>
<p>Word2Vec apprend des vecteurs denses pour chaque mot, de telle sorte que les mots sémantiquement proches soient proches dans l\'espace vectoriel.</p>
<pre><code>from gensim.models import Word2Vec

# Corpus de phrases en français (simplifié)
corpus = [
    ["dakar", "capitale", "sénégal", "ville"],
    ["thiès", "saint-louis", "ziguinchor", "ville"],
    ["université", "étudiant", "cours", "apprentissage"],
    ["intelligence", "artificielle", "données", "algorithme"]
]

# Entraînement Word2Vec
modele = Word2Vec(corpus, vector_size=100, window=5, min_count=1, workers=4)

# Mots similaires à "université"
similaires = modele.wv.most_similar("université", topn=5)
for mot, score in similaires:
    print(f"{mot}: {score:.3f}")</code></pre>
<h3>Application au Wolof</h3>
<p>Pour le wolof, il n\'existe pas encore de modèle Word2Vec standard. C\'est une opportunité de recherche : collecter des textes de presse sénégalaise (RFM, RTS, Rewmi) et entraîner un modèle adapté.</p>',
 'texte', NULL, 2, 22),

(@m1, 'TF-IDF et Moteur de Recherche Simple',
 '<h2>TF-IDF : Mesurer l\'Importance des Mots</h2>
<p>TF-IDF (Term Frequency–Inverse Document Frequency) est une technique simple mais puissante pour identifier les mots les plus pertinents d\'un document.</p>
<pre><code>from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

# Corpus de descriptions de cours SeneLearn
cours = [
    "Introduction au Machine Learning Python scikit-learn",
    "Deep Learning TensorFlow réseaux neurones convolutifs",
    "Développement Web React PHP MySQL fullstack",
    "Management projet agile Scrum sprint rétrospective",
    "Comptabilité SYSCOHADA états financiers entreprise"
]

vectoriseur = TfidfVectorizer()
matrice_tfidf = vectoriseur.fit_transform(cours)

# Moteur de recherche
def rechercher(requete):
    vecteur_requete = vectoriseur.transform([requete])
    similarites = cosine_similarity(vecteur_requete, matrice_tfidf)[0]
    idx = np.argmax(similarites)
    return cours[idx], similarites[idx]

resultat, score = rechercher("apprentissage automatique données")
print(f"Résultat : {resultat} (score: {score:.3f})")</code></pre>',
 'texte', NULL, 3, 18),

(@m2, 'Analyse de Sentiment avec Scikit-learn',
 '<h2>Classifier l\'Opinion des Internautes Sénégalais</h2>
<p>L\'analyse de sentiment détermine si un texte exprime une opinion <strong>positive</strong>, <strong>négative</strong> ou <strong>neutre</strong>. Application : surveiller les réseaux sociaux sénégalais.</p>
<pre><code>from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

# Données d\'exemple (tweets sur les services publics sénégalais)
tweets = [
    "SENELEC rek dafa nelaw ci kanam, vraiment nul !",
    "Tellement fier de l\'UCAD, meilleure université d\'Afrique de l\'Ouest",
    "La route de Thiès est enfin réparée, merci aux autorités",
    "Encore une coupure d\'eau à Dakar, inacceptable !",
    "Le nouveau TER est fantastique, quelle modernité !",
]
labels = [0, 2, 2, 0, 2]  # 0=négatif, 1=neutre, 2=positif

X_train, X_test, y_train, y_test = train_test_split(tweets, labels, test_size=0.2)

pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1,2))),
    ("clf",   LogisticRegression(max_iter=200))
])
pipeline.fit(X_train, y_train)
print(classification_report(y_test, pipeline.predict(X_test)))</code></pre>',
 'texte', NULL, 1, 25),

(@m2, 'LSTM pour la Classification de Texte',
 '<h2>Réseaux de Neurones Récurrents pour le NLP</h2>
<p>Les <strong>LSTM</strong> (Long Short-Term Memory) sont des réseaux capables de mémoriser des dépendances à long terme dans les séquences — essentiels pour comprendre le contexte d\'une phrase.</p>
<pre><code>import tensorflow as tf
from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.preprocessing.sequence import pad_sequences

# Paramètres
VOCAB_SIZE = 10000
MAX_LEN    = 100
EMBED_DIM  = 64

tokeniseur = Tokenizer(num_words=VOCAB_SIZE, oov_token="<OOV>")
tokeniseur.fit_on_texts(X_train)

# Conversion en séquences
seq_train = tokeniseur.texts_to_sequences(X_train)
seq_train = pad_sequences(seq_train, maxlen=MAX_LEN, padding="post")

# Modèle LSTM
modele = tf.keras.Sequential([
    tf.keras.layers.Embedding(VOCAB_SIZE, EMBED_DIM, input_length=MAX_LEN),
    tf.keras.layers.Bidirectional(tf.keras.layers.LSTM(64, return_sequences=True)),
    tf.keras.layers.GlobalMaxPooling1D(),
    tf.keras.layers.Dense(32, activation="relu"),
    tf.keras.layers.Dense(3, activation="softmax")
])

modele.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
modele.summary()</code></pre>',
 'texte', NULL, 2, 28),

(@m2, 'Évaluation et Amélioration des Modèles NLP',
 '<h2>Mesurer la Performance de son Modèle</h2>
<p>L\'accuracy seule ne suffit pas, surtout avec des classes déséquilibrées. Apprenez à interpréter la <strong>matrice de confusion</strong>, la <strong>précision</strong>, le <strong>rappel</strong> et le <strong>F1-score</strong>.</p>
<pre><code>from sklearn.metrics import confusion_matrix, classification_report
import seaborn as sns
import matplotlib.pyplot as plt

y_pred = pipeline.predict(X_test)

# Matrice de confusion
cm = confusion_matrix(y_test, y_pred)
sns.heatmap(cm, annot=True, fmt="d",
            xticklabels=["Négatif","Neutre","Positif"],
            yticklabels=["Négatif","Neutre","Positif"])
plt.title("Matrice de Confusion — Sentiment Analyse")
plt.show()

# Rapport détaillé
print(classification_report(y_test, y_pred,
      target_names=["Négatif","Neutre","Positif"]))</code></pre>
<h3>Techniques d\'Amélioration</h3>
<ul>
<li><strong>Data augmentation</strong> : paraphrase, back-translation (FR→EN→FR).</li>
<li><strong>Ensembling</strong> : combiner plusieurs modèles.</li>
<li><strong>Hyperparameter tuning</strong> : Optuna ou GridSearchCV.</li>
</ul>',
 'texte', NULL, 3, 20),

(@m3, 'Construire un Corpus Wolof',
 '<h2>La Rareté des Données en Langues Africaines</h2>
<p>Le wolof est parlé par plus de 10 millions de personnes, mais il est sous-représenté dans les ressources NLP. Construire un corpus wolof est un acte de valorisation culturelle autant qu\'un projet scientifique.</p>
<h3>Sources de Données</h3>
<ul>
<li><strong>Wikipedia en wolof</strong> (wo.wikipedia.org) : ~1500 articles disponibles en dump téléchargeable.</li>
<li><strong>Bible et Coran en wolof</strong> : textes libres de droits, vocabulaire riche.</li>
<li><strong>Presse sénégalaise</strong> : Senego.com, Dakar Actu (scraping éthique).</li>
<li><strong>Réseaux sociaux</strong> : tweets géolocalisés à Dakar avec l\'API Twitter.</li>
</ul>
<pre><code>import requests
from bs4 import BeautifulSoup

def scraper_wikipedia_wolof(nb_pages=50):
    corpus = []
    for i in range(0, nb_pages * 20, 20):
        url = f"https://wo.wikipedia.org/w/api.php?action=query&list=allpages&aplimit=20&apoffset={i}&format=json"
        resp = requests.get(url).json()
        for page in resp["query"]["allpages"]:
            page_url = f"https://wo.wikipedia.org/wiki/{page["title"].replace(" ", "_")}"
            page_resp = requests.get(page_url)
            soup = BeautifulSoup(page_resp.text, "html.parser")
            texte = " ".join(p.get_text() for p in soup.find_all("p"))
            corpus.append(texte)
    return corpus</code></pre>',
 'texte', NULL, 1, 22),

(@m3, 'Traduction Automatique Wolof-Français',
 '<h2>Construire un Modèle de Traduction Seq2Seq</h2>
<p>La traduction automatique neuronale (NMT) utilise une architecture <strong>encodeur-décodeur</strong> avec attention. Pour le wolof, nous partirons du modèle NLLB (No Language Left Behind) de Meta.</p>
<pre><code>from transformers import pipeline

# Meta NLLB-200 supporte le wolof (code: "wol_Latn")
traducteur = pipeline(
    "translation",
    model="facebook/nllb-200-distilled-600M",
    tokenizer="facebook/nllb-200-distilled-600M",
    src_lang="wol_Latn",
    tgt_lang="fra_Latn",
    max_length=256
)

# Phrases wolof de test
phrases_wolof = [
    "Jëf-jëf bi dafa baax.",         # L\'initiative est bonne.
    "Àlal bi nekk ci biir jamonoy dëkk.",  # La richesse est dans le travail communautaire.
    "SeneLearn dafa jàng ci kanam."   # SeneLearn enseigne en avance.
]

for phrase in phrases_wolof:
    resultat = traducteur(phrase)
    print(f"WO: {phrase}")
    print(f"FR: {resultat[0][\"translation_text\"]}")
    print()</code></pre>
<blockquote>Le modèle NLLB-200 de Meta supporte 200 langues dont le wolof. C\'est une avancée majeure pour la préservation des langues africaines.</blockquote>',
 'texte', NULL, 2, 25),

(@m3, 'Déploiement d\'un Analyseur de Sentiment',
 '<h2>De l\'Expérimentation à la Production</h2>
<p>Un modèle NLP n\'a de valeur que s\'il est accessible. Nous déployons notre analyseur de sentiment comme une API REST avec FastAPI.</p>
<pre><code>from fastapi import FastAPI
from pydantic import BaseModel
import joblib

app = FastAPI(title="SeneLearn NLP API")
modele_nlp = joblib.load("modele_sentiment.pkl")

class TexteInput(BaseModel):
    texte: str
    langue: str = "fr"  # "fr" ou "wo"

@app.post("/analyser")
def analyser_sentiment(data: TexteInput):
    prediction = modele_nlp.predict([data.texte])[0]
    proba      = modele_nlp.predict_proba([data.texte])[0]
    labels     = {0: "négatif", 1: "neutre", 2: "positif"}
    return {
        "texte":      data.texte,
        "sentiment":  labels[prediction],
        "confiance":  float(max(proba)),
        "langue":     data.langue
    }

# Lancer avec: uvicorn api_nlp:app --reload --port 8001</code></pre>
<h3>Interface Utilisateur</h3>
<p>Vous pouvez ensuite créer une interface React qui consomme cette API et affiche les résultats en temps réel — parfait comme projet de portfolio.</p>',
 'texte', NULL, 3, 20);


-- ═══════════════════════════════════════════════════════════════
--  FORMATION : APIs REST avec PHP et Architecture MVC
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%APIs REST%' LIMIT 1);
INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Fondamentaux REST et Architecture MVC',     1, 'Principes REST, verbes HTTP, codes de statut. Mise en place d\'une architecture MVC propre en PHP 8.'),
(@fid, 'Authentification JWT et Sécurité OWASP',   2, 'Tokens JWT, refresh tokens, middleware d\'auth. Protection contre les injections SQL, XSS et autres attaques OWASP Top 10.'),
(@fid, 'Documentation, Tests et Déploiement',      3, 'Documentation Swagger/OpenAPI, tests PHPUnit, déploiement sur serveur Linux avec Nginx.');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Les Principes REST : Ressources et Verbes HTTP',
 '<h2>Qu\'est-ce qu\'une API REST ?</h2>
<p>Une API REST (Representational State Transfer) est un style architectural pour concevoir des services web. Elle repose sur 6 contraintes définies par Roy Fielding en 2000.</p>
<h3>Les Verbes HTTP et leur Signification</h3>
<ul>
<li><strong>GET</strong> : Lire une ressource (idempotent, sans effet de bord).</li>
<li><strong>POST</strong> : Créer une nouvelle ressource.</li>
<li><strong>PUT</strong> : Remplacer entièrement une ressource.</li>
<li><strong>PATCH</strong> : Modifier partiellement une ressource.</li>
<li><strong>DELETE</strong> : Supprimer une ressource.</li>
</ul>
<h3>Codes de Statut HTTP Essentiels</h3>
<pre><code>// 2xx — Succès
200 OK              → Requête réussie (GET, PUT, PATCH)
201 Created         → Ressource créée (POST)
204 No Content      → Succès sans corps (DELETE)

// 4xx — Erreur client
400 Bad Request     → Données invalides
401 Unauthorized    → Non authentifié
403 Forbidden       → Authentifié mais non autorisé
404 Not Found       → Ressource inexistante
422 Unprocessable   → Validation échouée

// 5xx — Erreur serveur
500 Internal Error  → Erreur inattendue côté serveur</code></pre>
<h3>Design des URLs</h3>
<pre><code>// ✅ Bonnes pratiques REST
GET    /api/formations          → Liste toutes les formations
GET    /api/formations/42       → Détails formation #42
POST   /api/formations          → Créer une formation
PUT    /api/formations/42       → Mettre à jour formation #42
DELETE /api/formations/42       → Supprimer formation #42

// ❌ À éviter
GET    /api/getFormation?id=42
POST   /api/createFormation
GET    /api/deleteFormation/42</code></pre>',
 'texte', NULL, 1, 18),

(@m1, 'Architecture MVC en PHP 8 : Structure du Projet',
 '<h2>Le Pattern MVC : Séparation des Responsabilités</h2>
<p>Model-View-Controller divise une application en trois couches indépendantes, facilitant la maintenance, les tests et le travail en équipe.</p>
<h3>Structure de Dossiers Recommandée</h3>
<pre><code>api/
├── index.php              ← Point d\'entrée unique (router)
├── config/
│   └── Database.php       ← Singleton PDO
├── models/
│   ├── Formation.php      ← Logique métier + accès BDD
│   └── Etudiant.php
├── controllers/
│   ├── FormationController.php
│   └── EtudiantController.php
├── middleware/
│   └── AuthMiddleware.php ← Vérification JWT
└── .htaccess              ← Réécriture d\'URL Apache</code></pre>
<h3>Le Contrôleur PHP 8</h3>
<pre><code><?php
declare(strict_types=1);

class FormationController
{
    private PDO $db;

    public function __construct()
    {
        $this->db = Database::getInstance();
    }

    public function index(): void
    {
        $stmt = $this->db->query("SELECT * FROM formation WHERE statut = 'publie'");
        $this->json(["success" => true, "data" => $stmt->fetchAll()]);
    }

    public function show(int $id): void
    {
        $stmt = $this->db->prepare("SELECT * FROM formation WHERE Formation_ID = ?");
        $stmt->execute([$id]);
        $f = $stmt->fetch();
        if (!$f) { $this->json(["error" => "Introuvable"], 404); return; }
        $this->json(["success" => true, "formation" => $f]);
    }

    private function json(array $d, int $s = 200): void
    {
        http_response_code($s);
        echo json_encode($d, JSON_UNESCAPED_UNICODE);
    }
}</code></pre>',
 'texte', NULL, 2, 22),

(@m1, 'Routing et Middleware PHP',
 '<h2>Router Léger sans Framework</h2>
<p>Nous implémentons un router basé sur des regex — simple, rapide, et suffisant pour une API de taille moyenne.</p>
<pre><code><?php
// index.php — Point d\'entrée unique

$uri    = parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH);
$method = $_SERVER["REQUEST_METHOD"];

$routes = [
    "GET"  => [
        "/api/formations"           => fn() => (new FormationController())->index(),
        "/api/formations/(\d+)"     => fn($id) => (new FormationController())->show((int)$id),
        "/api/etudiants/(\d+)/cours"=> fn($id) => (new EtudiantController())->mesCours((int)$id),
    ],
    "POST" => [
        "/api/auth/connexion"       => fn() => (new AuthController())->connexion(),
        "/api/formations"           => fn() => (new FormationController())->creer(),
    ],
];

$matched = false;
foreach ($routes[$method] ?? [] as $pattern => $handler) {
    if (preg_match("#^{$pattern}$#", $uri, $m)) {
        array_shift($m);
        $handler(...$m);
        $matched = true;
        break;
    }
}

if (!$matched) {
    http_response_code(404);
    echo json_encode(["error" => "Route introuvable"]);
}</code></pre>
<h3>Middleware d\'Authentification</h3>
<pre><code>class AuthMiddleware
{
    public static function require(): array
    {
        $header = $_SERVER["HTTP_AUTHORIZATION"] ?? "";
        if (!str_starts_with($header, "Bearer ")) {
            http_response_code(401);
            echo json_encode(["error" => "Token manquant"]);
            exit;
        }
        $token = substr($header, 7);
        return self::verifierToken($token);
    }
}</code></pre>',
 'texte', NULL, 3, 20),

(@m2, 'JSON Web Tokens (JWT) : Théorie et Implémentation',
 '<h2>L\'Authentification Stateless avec JWT</h2>
<p>Un JWT est un token auto-porteur qui contient les informations de l\'utilisateur. Le serveur n\'a pas besoin de stocker les sessions en base de données.</p>
<h3>Structure d\'un JWT</h3>
<pre><code>// Un JWT = 3 parties encodées en Base64 séparées par des points
// HEADER.PAYLOAD.SIGNATURE

// Header
{"alg": "HS256", "typ": "JWT"}

// Payload (claims)
{
  "sub": 42,           // ID utilisateur
  "email": "a@ucad.sn",
  "role": "etudiant",
  "iat": 1718000000,   // Issued at
  "exp": 1718086400    // Expires (+ 24h)
}

// Signature = HMAC-SHA256(base64(header) + "." + base64(payload), SECRET)</code></pre>
<h3>Implémentation PHP sans bibliothèque</h3>
<pre><code><?php
class JWT
{
    private const SECRET = "votre_clé_secrète_très_longue_et_aléatoire";

    public static function generer(array $payload): string
    {
        $header  = base64_encode(json_encode(["alg"=>"HS256","typ"=>"JWT"]));
        $payload = base64_encode(json_encode($payload));
        $sig     = base64_encode(hash_hmac("sha256", "$header.$payload", self::SECRET, true));
        return "$header.$payload.$sig";
    }

    public static function verifier(string $token): array
    {
        [$header, $payload, $sig] = explode(".", $token);
        $sigAttendue = base64_encode(hash_hmac("sha256", "$header.$payload", self::SECRET, true));
        if (!hash_equals($sigAttendue, $sig)) {
            throw new \Exception("Token invalide");
        }
        $data = json_decode(base64_decode($payload), true);
        if ($data["exp"] < time()) throw new \Exception("Token expiré");
        return $data;
    }
}</code></pre>',
 'texte', NULL, 1, 25),

(@m2, 'Sécurité OWASP : Protéger son API',
 '<h2>Les 10 Vulnérabilités les Plus Critiques (OWASP)</h2>
<p>L\'OWASP Top 10 liste les risques de sécurité les plus répandus. Voici comment les contrer dans une API PHP.</p>
<h3>1. Injection SQL</h3>
<pre><code>// ❌ DANGEREUX — Injection SQL possible
$id = $_GET["id"];
$stmt = $pdo->query("SELECT * FROM users WHERE id = $id");

// ✅ SÉCURISÉ — Requête préparée (paramétrique)
$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
$stmt->execute([$id]);</code></pre>
<h3>2. Broken Authentication</h3>
<pre><code>// ✅ Hashage bcrypt avec coût élevé
$hash = password_hash($motDePasse, PASSWORD_BCRYPT, ["cost" => 12]);

// ✅ Vérification sécurisée (résistant aux timing attacks)
if (password_verify($motDePasse, $hashBDD)) { /* succès */ }</code></pre>
<h3>3. Exposition de Données Sensibles</h3>
<pre><code>// ❌ Ne jamais retourner des champs sensibles
$user = $stmt->fetch(); // contient mot_de_passe_hash !
echo json_encode($user);

// ✅ Sélectionner uniquement les champs nécessaires
$stmt = $pdo->prepare("SELECT id, nom, prenom, email, role FROM utilisateurs WHERE id = ?");
$stmt->execute([$id]);
echo json_encode($stmt->fetch());</code></pre>
<h3>4. CORS — Configuration Sécurisée</h3>
<pre><code>$origin  = $_SERVER["HTTP_ORIGIN"] ?? "";
$allowed = ["https://votre-app.sn", "http://localhost:3000"];
if (in_array($origin, $allowed, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header("Vary: Origin");
}</code></pre>',
 'texte', NULL, 2, 28),

(@m2, 'Rate Limiting et Validation des Entrées',
 '<h2>Valider les Entrées : La Première Ligne de Défense</h2>
<p>Ne jamais faire confiance aux données venant du client. Toute entrée doit être validée côté serveur.</p>
<pre><code><?php
class Validateur
{
    private array $erreurs = [];

    public function requis(string $champ, mixed $valeur): self
    {
        if (empty($valeur)) $this->erreurs[$champ] = "Ce champ est requis.";
        return $this;
    }

    public function email(string $champ, string $valeur): self
    {
        if (!filter_var($valeur, FILTER_VALIDATE_EMAIL)) {
            $this->erreurs[$champ] = "Email invalide.";
        }
        return $this;
    }

    public function longueur(string $champ, string $valeur, int $min, int $max): self
    {
        $len = mb_strlen($valeur);
        if ($len < $min || $len > $max) {
            $this->erreurs[$champ] = "Entre $min et $max caractères.";
        }
        return $this;
    }

    public function valide(): bool  { return empty($this->erreurs); }
    public function erreurs(): array { return $this->erreurs; }
}

// Utilisation
$v = (new Validateur())
    ->requis("email",    $body["email"] ?? "")
    ->email("email",     $body["email"] ?? "")
    ->requis("mot_de_passe", $body["mot_de_passe"] ?? "")
    ->longueur("mot_de_passe", $body["mot_de_passe"] ?? "", 8, 72);

if (!$v->valide()) {
    http_response_code(422);
    echo json_encode(["erreurs" => $v->erreurs()]);
    exit;
}</code></pre>',
 'texte', NULL, 3, 22),

(@m3, 'Documentation API avec Swagger/OpenAPI',
 '<h2>Documenter son API : La Clé d\'une Bonne DX</h2>
<p>Une API non documentée est une API inutilisable. OpenAPI (Swagger) est le standard industriel pour décrire les APIs REST.</p>
<pre><code># openapi.yaml
openapi: "3.0.3"
info:
  title: SeneLearn API
  version: "1.0.0"
  description: API de la plateforme e-learning SeneLearn

servers:
  - url: http://localhost:8000/api
    description: Serveur de développement

paths:
  /formations:
    get:
      summary: Liste toutes les formations publiées
      tags: [Formations]
      security:
        - BearerAuth: []
      responses:
        "200":
          description: Liste de formations
          content:
            application/json:
              schema:
                type: object
                properties:
                  success:
                    type: boolean
                  data:
                    type: array
                    items:
                      $ref: "#/components/schemas/Formation"
        "401":
          description: Non authentifié

components:
  schemas:
    Formation:
      type: object
      properties:
        Formation_ID: { type: integer }
        Libelle:      { type: string }
        prix:         { type: number }
        statut:       { type: string, enum: [publie, brouillon] }
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT</code></pre>
<p>Accédez à l\'interface Swagger UI sur <code>http://localhost:8000/api/docs</code> pour tester vos endpoints en direct.</p>',
 'texte', NULL, 1, 20),

(@m3, 'Tests PHPUnit pour votre API',
 '<h2>Tester son API : Garantir la Qualité</h2>
<p>Les tests automatisés sont indispensables pour une API en production. PHPUnit est le framework de tests standard de l\'écosystème PHP.</p>
<pre><code><?php
// tests/FormationControllerTest.php
use PHPUnit\Framework\TestCase;

class FormationControllerTest extends TestCase
{
    private PDO $db;
    private FormationController $ctrl;

    protected function setUp(): void
    {
        // Base de données de test (SQLite en mémoire)
        $this->db   = new PDO("sqlite::memory:");
        $this->ctrl = new FormationController($this->db);
        $this->creerSchema();
    }

    public function testIndexRetourneFormationsPubliees(): void
    {
        // Arrange
        $this->insererFormationTest(["statut" => "publie"]);
        $this->insererFormationTest(["statut" => "brouillon"]);

        // Act
        ob_start();
        $this->ctrl->index();
        $json = json_decode(ob_get_clean(), true);

        // Assert
        $this->assertTrue($json["success"]);
        $this->assertCount(1, $json["data"]);
    }

    public function testShow404SiInexistant(): void
    {
        ob_start();
        $this->ctrl->show(9999);
        $json = json_decode(ob_get_clean(), true);
        $this->assertEquals(404, http_response_code());
    }
}
</code></pre>
<pre><code># Lancer les tests
./vendor/bin/phpunit tests/ --coverage-html coverage/</code></pre>',
 'texte', NULL, 2, 22),

(@m3, 'Déploiement sur Serveur Linux avec Nginx',
 '<h2>Passer de localhost à la Production</h2>
<p>Nous déployons l\'API sur un VPS Ubuntu avec Nginx comme reverse proxy et PHP-FPM.</p>
<h3>Configuration Nginx</h3>
<pre><code># /etc/nginx/sites-available/senelearn-api
server {
    listen 80;
    server_name api.senelearn.sn;
    root /var/www/senelearn/backend;
    index index.php;

    # Réécriture pour le router PHP
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_index index.php;
        include fastcgi_params;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
    }

    # Désactiver l\'accès aux fichiers sensibles
    location ~ /\. { deny all; }
}</code></pre>
<h3>Variables d\'Environnement</h3>
<pre><code># .env (jamais commité dans Git !)
DB_HOST=localhost
DB_NAME=senelearn_prod
DB_USER=senelearn_user
DB_PASS=mot_de_passe_fort_ici
JWT_SECRET=cle_secrete_256_bits_aleatoire
APP_ENV=production</code></pre>
<h3>Script de Déploiement</h3>
<pre><code>#!/bin/bash
git pull origin main
composer install --no-dev --optimize-autoloader
php artisan migrate --force
nginx -s reload
echo "✅ Déploiement réussi !"</code></pre>',
 'texte', NULL, 3, 25);


-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Next.js 14 et le Développement Web Moderne
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Next.js%' LIMIT 1);
INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Next.js 14 : App Router et Composants Serveur', 1, 'Architecture App Router, Server Components vs Client Components. Layouts, pages, loading et error boundaries.'),
(@fid, 'Rendu et Récupération de Données',              2, 'SSR, SSG, ISR et les nouvelles APIs fetch. Prisma ORM pour la base de données. Route Handlers.'),
(@fid, 'Optimisation, Auth et Déploiement Vercel',      3, 'next/image, next/font, Metadata API. Authentification avec NextAuth.js. Déploiement zero-config sur Vercel.');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Introduction à Next.js 14 : Pourquoi Next ?',
 '<h2>Next.js : Le Méta-Framework React pour la Production</h2>
<p>Next.js est construit sur React et résout les problèmes fondamentaux des SPAs : référencement (SEO), performances initiales et gestion du rendu.</p>
<h3>React vs Next.js</h3>
<ul>
<li><strong>React pur (CRA/Vite)</strong> : rendu côté client uniquement → mauvais SEO, chargement initial lent.</li>
<li><strong>Next.js</strong> : rendu hybride (SSR + SSG + CSR) → excellent SEO, performances optimales.</li>
</ul>
<h3>Créer un Projet Next.js 14</h3>
<pre><code>npx create-next-app@latest senelearn-next \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

cd senelearn-next && npm run dev</code></pre>
<h3>Structure App Router</h3>
<pre><code>src/app/
├── layout.tsx           ← Layout racine (HTML, body)
├── page.tsx             ← Page d\'accueil (/)
├── loading.tsx          ← UI de chargement (Suspense)
├── error.tsx            ← Gestion d\'erreurs
├── formations/
│   ├── page.tsx         ← /formations
│   └── [id]/
│       └── page.tsx     ← /formations/42
└── api/
    └── formations/
        └── route.ts     ← /api/formations (Route Handler)</code></pre>',
 'texte', NULL, 1, 20),

(@m1, 'Server Components vs Client Components',
 '<h2>La Révolution des React Server Components</h2>
<p>Next.js 14 introduit une distinction fondamentale : les composants peuvent s\'exécuter <strong>côté serveur</strong> (par défaut) ou <strong>côté client</strong> (avec <code>"use client"</code>).</p>
<h3>Server Component (par défaut)</h3>
<pre><code>// app/formations/page.tsx — S\'exécute côté serveur
// Peut accéder directement à la BDD, aux fichiers, aux variables d\'env secrètes

import { db } from "@/lib/db";

export default async function FormationsPage() {
  // Fetch direct sans useEffect ni useState
  const formations = await db.formation.findMany({
    where: { statut: "publie" },
    orderBy: { Formation_ID: "desc" },
  });

  return (
    <div>
      <h1>Catalogue des Formations</h1>
      {formations.map(f => (
        <div key={f.Formation_ID}>{f.Libelle}</div>
      ))}
    </div>
  );
}</code></pre>
<h3>Client Component</h3>
<pre><code>"use client"; // ← Directive obligatoire pour les hooks React

import { useState } from "react";

export default function SearchBar({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState("");

  return (
    <input
      value={query}
      onChange={e => { setQuery(e.target.value); onSearch(e.target.value); }}
      placeholder="Rechercher une formation..."
      className="border rounded-xl px-4 py-2 w-full"
    />
  );
}</code></pre>
<blockquote>Règle d\'or : gardez les composants en Server Components par défaut. Ajoutez "use client" uniquement quand vous avez besoin d\'interactivité, de hooks, ou d\'événements navigateur.</blockquote>',
 'texte', NULL, 2, 25),

(@m1, 'Layouts et Navigation avec Link',
 '<h2>Les Layouts : DRY pour l\'Interface</h2>
<p>Les layouts partagent leur état et leur UI entre plusieurs pages. En Next.js 14, ils s\'imbriquent automatiquement.</p>
<pre><code>// app/layout.tsx — Layout global
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata = {
  title: "SeneLearn — E-Learning Sénégal",
  description: "La plateforme d\'excellence des universités sénégalaises",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={jakarta.className}>
        <header>/* Navbar */</header>
        <main>{children}</main>
        <footer>/* Footer */</footer>
      </body>
    </html>
  );
}

// app/dashboard/layout.tsx — Layout imbriqué
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <aside>/* Sidebar */</aside>
      <section className="flex-1">{children}</section>
    </div>
  );
}</code></pre>
<h3>Navigation avec le composant Link</h3>
<pre><code>import Link from "next/link";
import { useRouter } from "next/navigation"; // "next/navigation" en App Router

// Navigation déclarative
<Link href="/formations/42" prefetch={true}>Voir la formation</Link>

// Navigation programmatique
const router = useRouter();
router.push("/dashboard");
router.back();</code></pre>',
 'texte', NULL, 3, 22),

(@m2, 'Récupération de Données : SSR, SSG et ISR',
 '<h2>Les Trois Stratégies de Rendu Next.js</h2>
<p>Next.js vous laisse choisir comment chaque page est rendue, selon ses besoins en fraîcheur des données et en performances.</p>
<h3>Static Site Generation (SSG) — par défaut</h3>
<pre><code>// Rendu au build time — Ultra-rapide, CDN-friendly
export default async function FormationPage({ params }: { params: { id: string } }) {
  const formation = await fetch(`https://api.senelearn.sn/api/formations/${params.id}`, {
    cache: "force-cache" // Mise en cache permanente
  }).then(r => r.json());

  return <div>{formation.Libelle}</div>;
}

// Générer les paths statiquement
export async function generateStaticParams() {
  const formations = await fetch("https://api.senelearn.sn/api/formations").then(r => r.json());
  return formations.data.map((f: any) => ({ id: String(f.Formation_ID) }));
}</code></pre>
<h3>Server-Side Rendering (SSR)</h3>
<pre><code>// Rendu à chaque requête — Données toujours fraîches
export default async function DashboardPage() {
  const data = await fetch("https://api.senelearn.sn/api/etudiant/dashboard", {
    cache: "no-store", // ← Désactive le cache → SSR
    headers: { Authorization: `Bearer ${await getToken()}` }
  }).then(r => r.json());

  return <Dashboard donnees={data} />;
}</code></pre>
<h3>Incremental Static Regeneration (ISR)</h3>
<pre><code>// Régénéré toutes les 60 secondes — Meilleur compromis
const formations = await fetch("https://api.senelearn.sn/api/formations", {
  next: { revalidate: 60 } // ← Revalider toutes les 60s
}).then(r => r.json());</code></pre>',
 'texte', NULL, 1, 28),

(@m2, 'Prisma ORM : Base de Données Type-Safe',
 '<h2>Prisma : L\'ORM Moderne pour TypeScript</h2>
<p>Prisma génère automatiquement un client TypeScript typé à partir de votre schéma de base de données. Fini les requêtes SQL manuelles et les erreurs de typage.</p>
<pre><code># Installation
npm install prisma @prisma/client
npx prisma init --datasource-provider mysql

# prisma/schema.prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Formation {
  Formation_ID Int      @id @default(autoincrement())
  Libelle      String
  prix         Decimal  @default(0)
  statut       String   @default("brouillon")
  createdAt    DateTime @default(now())
  modules      Module[]
}

model Module {
  Module_ID   Int       @id @default(autoincrement())
  Formation_ID Int
  Titre       String
  formation   Formation @relation(fields: [Formation_ID], references: [Formation_ID])
  lecons      Lecon[]
}</code></pre>
<h3>Requêtes Prisma Typées</h3>
<pre><code>import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Requête avec jointures
const formations = await prisma.formation.findMany({
  where: { statut: "publie" },
  include: {
    modules: {
      include: { lecons: { orderBy: { Indice_Ordre: "asc" } } }
    }
  },
  orderBy: { Formation_ID: "desc" },
  take: 10,
});</code></pre>',
 'texte', NULL, 2, 25),

(@m2, 'Route Handlers et API dans Next.js',
 '<h2>Créer des API Routes avec l\'App Router</h2>
<p>Next.js vous permet de créer des endpoints API directement dans votre application avec les Route Handlers.</p>
<pre><code>// app/api/formations/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const categorie = searchParams.get("categorie");

  const formations = await prisma.formation.findMany({
    where: {
      statut: "publie",
      ...(categorie ? { Categorie_ID: parseInt(categorie) } : {}),
    },
    orderBy: { Formation_ID: "desc" },
  });

  return NextResponse.json({ success: true, data: formations });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { Libelle, prix, Formateur_ID } = body;

  if (!Libelle || !Formateur_ID) {
    return NextResponse.json({ error: "Données manquantes" }, { status: 400 });
  }

  const nouvelle = await prisma.formation.create({
    data: { Libelle, prix: prix ?? 0, Formateur_ID },
  });

  return NextResponse.json({ success: true, formation: nouvelle }, { status: 201 });
}</code></pre>',
 'texte', NULL, 3, 22),

(@m3, 'Optimisation des Performances Next.js',
 '<h2>Construire pour la Production : Performances</h2>
<p>Next.js inclut des outils d\'optimisation automatiques. Voici comment en tirer le maximum.</p>
<h3>Optimisation des Images avec next/image</h3>
<pre><code>import Image from "next/image";

// ✅ Optimisé : compression, format WebP, lazy loading automatiques
export function CarteFormation({ formation }) {
  return (
    <div className="rounded-2xl overflow-hidden">
      <Image
        src={formation.image_url}
        alt={formation.Libelle}
        width={400}
        height={225}
        className="w-full object-cover"
        priority={false}     // lazy par défaut
        placeholder="blur"   // affiche un placeholder flou
      />
      <div className="p-4">
        <h3>{formation.Libelle}</h3>
      </div>
    </div>
  );
}</code></pre>
<h3>Fonts avec next/font</h3>
<pre><code>import { Plus_Jakarta_Sans, Inter } from "next/font/google";

// Téléchargé au build, auto-hébergé — zéro FOUT, privacy-friendly
export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});</code></pre>
<h3>Bundle Analysis</h3>
<pre><code>npm install @next/bundle-analyzer
# Voir la taille de chaque chunk
ANALYZE=true npm run build</code></pre>',
 'texte', NULL, 1, 20),

(@m3, 'Authentification avec NextAuth.js',
 '<h2>NextAuth.js v5 : Auth Complète en 30 Minutes</h2>
<p>NextAuth.js est la solution d\'authentification standard pour Next.js. Il supporte OAuth (Google, GitHub), email magique, et credentials.</p>
<pre><code>// app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "Email / Mot de passe",
      credentials: {
        email:       { label: "Email",         type: "email"    },
        mot_de_passe:{ label: "Mot de passe",  type: "password" },
      },
      async authorize(credentials) {
        const res = await fetch("http://localhost:8000/api/auth/connexion", {
          method: "POST",
          body: JSON.stringify(credentials),
          headers: { "Content-Type": "application/json" },
        });
        const user = await res.json();
        if (res.ok && user.token) return user;
        return null;
      },
    }),
  ],
  callbacks: {
    jwt: ({ token, user }) => ({ ...token, ...user }),
    session: ({ session, token }) => ({ ...session, user: token }),
  },
  pages: { signIn: "/connexion" },
});

export { handler as GET, handler as POST };</code></pre>',
 'texte', NULL, 2, 25),

(@m3, 'Déploiement sur Vercel : Zero-Config',
 '<h2>De localhost à Production en 5 Minutes</h2>
<p>Vercel est la plateforme créée par les auteurs de Next.js. Le déploiement est optimisé pour Next.js avec Edge Network mondial, Preview Deployments et analytics intégrés.</p>
<h3>Étapes de Déploiement</h3>
<pre><code># 1. Installer Vercel CLI
npm install -g vercel

# 2. Connexion
vercel login

# 3. Déployer (depuis la racine du projet)
vercel --prod

# Vercel détecte automatiquement Next.js et configure :
# - Build command: next build
# - Output directory: .next
# - Framework preset: Next.js</code></pre>
<h3>Variables d\'Environnement sur Vercel</h3>
<p>Dans le dashboard Vercel (Settings → Environment Variables) :</p>
<pre><code>DATABASE_URL       = mysql://...@planetscale.com/senelearn
NEXTAUTH_SECRET    = votre_secret_256_bits
NEXTAUTH_URL       = https://senelearn.vercel.app
NEXT_PUBLIC_API_URL= https://api.senelearn.sn</code></pre>
<h3>Preview Deployments</h3>
<p>Chaque push sur une branche Git crée automatiquement un déploiement de prévisualisation avec une URL unique — parfait pour tester avant de merger en production.</p>
<blockquote>Avec Vercel, votre application Next.js est distribuée sur un CDN Edge mondial. Les utilisateurs sénégalais seront servis depuis le point de présence le plus proche (souvent Johannesburg ou Amsterdam).</blockquote>',
 'texte', NULL, 3, 20);


-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Leadership et Management d'Équipe en Afrique
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Leadership%' LIMIT 1);

INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Fondements du Leadership Africain', 1, 'Comprendre les styles de leadership adaptés au contexte africain'),
(@fid, 'Gestion d\'Équipe et Communication', 2, 'Techniques pour motiver, déléguer et communiquer efficacement'),
(@fid, 'Stratégie et Prise de Décision', 3, 'Outils de planification stratégique et gestion du changement');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Le Leadership en Contexte Africain',
'<h2>Leader en Afrique : Entre Tradition et Modernité</h2><p>Le leadership en Afrique doit intégrer les valeurs culturelles, les dynamiques communautaires et les réalités économiques locales.</p><h3>Modèles de Leadership Africains</h3><ul><li><strong>Ubuntu</strong> : Je suis parce que nous sommes — le leader sert la communauté</li><li><strong>Kotodwe (Ghana)</strong> : leadership par le consensus</li><li><strong>Indaba (Zulu)</strong> : réunion ouverte où chacun peut s\'exprimer</li></ul><h3>Styles de Leadership</h3><table border=\"1\"><tr><th>Style</th><th>Quand l\'utiliser</th></tr><tr><td>Directif</td><td>Crise, urgence, équipe novice</td></tr><tr><td>Participatif</td><td>Équipe expérimentée, décisions complexes</td></tr><tr><td>Transformationnel</td><td>Vision long terme, changement organisationnel</td></tr><tr><td>Serviteur</td><td>Contexte NGO, développement communautaire</td></tr></table><blockquote>Le vrai chef n\'a pas de disciples, il a des successeurs. — Proverbe africain</blockquote>',
'texte', NULL, 1, 25),

(@m1, 'Intelligence Émotionnelle du Leader',
'<h2>L\'Intelligence Émotionnelle : Le Facteur Décisif</h2><p>90% des leaders performants ont une haute intelligence émotionnelle. En Afrique, où les relations sont primordiales, cette compétence est critique.</p><h3>Les 5 Composantes</h3><ol><li><strong>Conscience de soi</strong> : Connaître ses émotions, forces et limites</li><li><strong>Maîtrise de soi</strong> : Contrôler ses réactions impulsives</li><li><strong>Motivation intrinsèque</strong> : Être mû par des valeurs</li><li><strong>Empathie</strong> : Comprendre les émotions des autres</li><li><strong>Compétences sociales</strong> : Gérer les relations habilement</li></ol><h3>Exercice : Journal du Leader</h3><pre><code>Chaque soir, 3 questions :
1. Quelle émotion forte ai-je ressentie ? Qu\'est-ce qui l\'a déclenchée ?
2. Quelle décision ai-je prise sous l\'emprise d\'une émotion ?
3. Un membre de mon équipe semblait-il en difficulté ?</code></pre>',
'texte', NULL, 2, 20),

(@m1, 'Éthique et Intégrité en Leadership',
'<h2>L\'Intégrité : Fondation Indispensable du Leader</h2><p>En Afrique, la corruption mine la confiance. Le leader intègre est un avantage compétitif rare et précieux.</p><h3>Principes d\'un Leadership Éthique</h3><ul><li><strong>Transparence</strong> : Communiquer honnêtement, même les mauvaises nouvelles</li><li><strong>Cohérence</strong> : Faire ce qu\'on dit, dire ce qu\'on fait</li><li><strong>Équité</strong> : Traiter chacun avec justice, indépendamment des liens familiaux</li><li><strong>Responsabilité</strong> : Assumer ses erreurs sans chercher de bouc émissaire</li></ul><h3>Cas Pratique : Dilemme Éthique</h3><pre><code>Situation : Votre cousin demande un poste pour lequel il n\'est pas qualifié.

Option A : Refuser + proposer une formation
  Court terme : tension familiale
  Long terme : respect de l\'équipe, meilleure performance

Option B : Accepter par obligation sociale
  Court terme : paix familiale
  Long terme : ressentiment équipe, baisse performance

Option C : Créer un poste adapté à ses compétences réelles
  → Solution créative qui respecte les deux valeurs</code></pre>',
'texte', NULL, 3, 18),

(@m2, 'Techniques de Communication du Leader',
'<h2>La Communication : L\'Outil Principal du Leader</h2><p>Un leader passe 70% de son temps à communiquer. Maîtriser cette compétence multiplie son efficacité.</p><h3>Communication Non-Violente (CNV)</h3><pre><code>OBSERVATION : "J\'ai remarqué que le rapport n\'a pas été rendu à temps..."
SENTIMENT   : "Je me sens préoccupé..."
BESOIN      : "J\'ai besoin de pouvoir planifier les présentations..."
DEMANDE     : "Pourrais-tu me prévenir 24h à l\'avance si tu rencontres un obstacle ?"</code></pre><h3>Communication en Réunion</h3><ul><li><strong>Ordre du jour partagé</strong> 24h avant — respecte le temps de chacun</li><li><strong>Règle des 2 pizzas</strong> — pas plus de personnes que 2 pizzas peuvent nourrir</li><li><strong>Time-boxing</strong> — chaque point a une durée fixe</li><li><strong>Décisions écrites</strong> — qui fait quoi pour quand</li></ul>',
'texte', NULL, 1, 22),

(@m2, 'Délégation Efficace et Motivation',
'<h2>Déléguer : Le Levier de Multiplication du Leader</h2><p>Un leader qui ne délègue pas est un manager surchargé qui freine son équipe.</p><h3>Matrice de Délégation</h3><pre><code>               COMPÉTENCE FAIBLE    COMPÉTENCE FORTE
MOTIVATION     ┌──────────────────┬──────────────────┐
FORTE          │  FORMER          │  DÉLÉGUER        │
               │  (coaching)      │  (autonomie)     │
               ├──────────────────┼──────────────────┤
MOTIVATION     │  DIRIGER         │  MOTIVER         │
FAIBLE         │  (instructions)  │  (reconnaitre)   │
               └──────────────────┴──────────────────┘</code></pre><h3>Les 5 Niveaux de Délégation</h3><ol><li>Faire exactement ce que je dis</li><li>Étudier et me proposer des options</li><li>Me recommander une solution et agir si j\'approuve</li><li>Décider et m\'informer</li><li>Décider entièrement — tu gères</li></ol><h3>Motiver sans Budget Excessif</h3><ul><li>Reconnaissance publique sincère</li><li>Responsabilités élargies</li><li>Formation et développement personnel</li><li>Flexibilité horaire</li></ul>',
'texte', NULL, 2, 25),

(@m2, 'Gestion des Conflits en Équipe',
'<h2>Transformer les Conflits en Opportunités</h2><p>Le conflit est inévitable. Le leader efficace ne l\'évite pas — il le gère constructivement.</p><h3>Processus de Médiation en 6 Étapes</h3><pre><code>1. SÉPARER les parties : rencontres individuelles d\'abord
2. IDENTIFIER les besoins sous-jacents (pas les positions)
3. CRÉER un espace neutre avec règles de communication
4. REFORMULER positivement : "Comment pouvons-nous tous deux obtenir ce dont nous avons besoin ?"
5. CO-CONSTRUIRE des solutions (brainstorming sans jugement)
6. FORMALISER l\'accord : écrit, signé, avec indicateurs de succès</code></pre><h3>Sources de Conflits en Contexte Africain</h3><ul><li>Différences ethniques instrumentalisées</li><li>Compétition pour ressources limitées</li><li>Ambiguïté des rôles et responsabilités</li><li>Opposition séniorité vs compétence</li></ul>',
'texte', NULL, 3, 20),

(@m3, 'Planification Stratégique pour PME Africaines',
'<h2>Stratégie d\'Entreprise : De la Vision à l\'Action</h2><p>La planification stratégique n\'est pas réservée aux grandes entreprises. Une PME sénégalaise peut et doit avoir une stratégie claire.</p><h3>Analyse SWOT Adaptée</h3><pre><code>Exemple : Boutique de vêtements à Dakar

FORCES               FAIBLESSES
• Tissu local        • Capital limité
• Artisans qualifiés • Pas de présence en ligne

OPPORTUNITÉS         MENACES
• E-commerce         • Friperie bon marché
• Diaspora           • Hausse prix matières premières</code></pre><h3>Modèle OKR</h3><pre><code>OBJECTIF : Doubler le chiffre d\'affaires en 2 ans

KR1 : Ouvrir une boutique en ligne → 500 abonnés / 6 mois
KR2 : Collections pour la diaspora → 50 commandes/mois / 1 an
KR3 : Former 2 tailleurs → Production +40% / 3 mois</code></pre>',
'texte', NULL, 1, 25),

(@m3, 'Gestion du Changement Organisationnel',
'<h2>Conduire le Changement Sans Résistance</h2><p>70% des projets de transformation échouent par résistance humaine. Comprendre cette résistance est une compétence clé.</p><h3>Les 8 Étapes de Kotter</h3><ol><li>Créer un sentiment d\'urgence</li><li>Former une coalition directrice puissante</li><li>Développer une vision et une stratégie claires</li><li>Communiquer la vision du changement</li><li>Responsabiliser les collaborateurs</li><li>Générer des victoires à court terme</li><li>Consolider les gains et produire plus de changement</li><li>Ancrer les nouvelles pratiques dans la culture</li></ol><h3>Gérer la Résistance</h3><pre><code>Résistance par peur    → Rassurer, former, accompagner
Résistance par intérêt → Négocier, trouver un compromis
Résistance par conviction → Débattre, écouter, ajuster</code></pre>',
'texte', NULL, 2, 22),

(@m3, 'Construire une Culture d\'Excellence',
'<h2>La Culture : L\'ADN de Votre Organisation</h2><p>Peter Drucker : "La culture mange la stratégie au petit-déjeuner." Une culture forte attire et retient les talents.</p><h3>Composantes d\'une Culture d\'Excellence</h3><ul><li><strong>Valeurs partagées</strong> : Définies collectivement, vécues quotidiennement</li><li><strong>Rituels significatifs</strong> : Cérémonies de reconnaissance, rétrospectives</li><li><strong>Récits fondateurs</strong> : Histoires qui incarnent les valeurs</li><li><strong>Héros culturels</strong> : Collaborateurs exemplaires célébrés publiquement</li></ul><h3>Framework pour Définir Votre Culture</h3><pre><code>1. ATELIER VALEURS (2h) : chacun écrit 5 valeurs, vote collectif → 5 valeurs fondatrices
2. COMPORTEMENTS : pour chaque valeur → ce qu\'on fait / ce qu\'on ne fait jamais
3. INTÉGRATION RH : entretiens, évaluation performance, onboarding culturel</code></pre><blockquote>Une culture n\'est pas ce que vous écrivez sur le mur. C\'est ce que vous faites quand personne ne regarde.</blockquote>',
'texte', NULL, 3, 20);

-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Épidémiologie et Santé Communautaire
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Épidémiologie%' LIMIT 1);

INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Fondements de l\'Épidémiologie', 1, 'Mesures de fréquence, biais et causalité en santé publique'),
(@fid, 'Surveillance Épidémiologique', 2, 'Systèmes de surveillance, alertes et réponse aux épidémies'),
(@fid, 'Santé Communautaire en Afrique', 3, 'Promotion de la santé, agents communautaires et maladies prioritaires');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Introduction à l\'Épidémiologie',
'<h2>L\'Épidémiologie : La Science de la Santé des Populations</h2><p>L\'épidémiologie étudie la distribution et les déterminants des maladies dans les populations humaines.</p><h3>Définitions Fondamentales</h3><ul><li><strong>Incidence</strong> : Nombre de nouveaux cas dans une période donnée / Population à risque</li><li><strong>Prévalence</strong> : Nombre total de cas (nouveaux + anciens) / Population totale</li><li><strong>Létalité</strong> : Décès dus à la maladie / Nombre de cas de la maladie × 100</li><li><strong>Mortalité</strong> : Décès / Population totale × 1000</li></ul><h3>Triangle Épidémiologique</h3><pre><code>         AGENT (pathogène)
            ╱     ╲
           ╱       ╲
     HÔTE ═══════ ENVIRONNEMENT

La maladie survient quand l\'équilibre est rompu :
• Agent virulent + Hôte non immunisé + Environnement favorable = ÉPIDÉMIE</code></pre><h3>Chaîne de Transmission</h3><p>Réservoir → Porte de sortie → Mode de transmission → Porte d\'entrée → Hôte susceptible</p>',
'texte', NULL, 1, 30),

(@m1, 'Mesures Épidémiologiques et Biais',
'<h2>Mesurer le Risque : Ratios, Odds et Intervalles de Confiance</h2><h3>Risque Relatif (RR)</h3><pre><code>Tableau 2×2 :
                  Maladie+   Maladie-
Exposé+     │    a        b    │  a+b
Exposé-     │    c        d    │  c+d

RR = [a/(a+b)] / [c/(c+d)]

Interprétation :
RR = 1   → Pas d\'association
RR > 1   → Facteur de risque (exposition augmente le risque)
RR < 1   → Facteur protecteur</code></pre><h3>Odds Ratio (OR) — Études Cas-Témoins</h3><pre><code>OR = (a × d) / (b × c)

Utilisé quand la maladie est rare et qu\'on ne peut pas calculer l\'incidence</code></pre><h3>Principaux Biais</h3><ul><li><strong>Biais de sélection</strong> : L\'échantillon ne représente pas la population</li><li><strong>Biais d\'information</strong> : Mesure incorrecte de l\'exposition ou de la maladie</li><li><strong>Biais de confusion</strong> : Une 3e variable explique l\'association observée</li></ul>',
'texte', NULL, 2, 35),

(@m1, 'Études Épidémiologiques',
'<h2>Choisir le Bon Schéma d\'Étude</h2><h3>Comparaison des Designs</h3><pre><code>ÉTUDE           TEMPORALITÉ    AVANTAGES              LIMITES
Transversale    Instantanée    Rapide, peu coûteux    Causalité impossible
Cas-témoins     Rétrospective  Maladies rares, rapide Biais de mémoire
Cohorte         Prospective    Causalité possible     Long, coûteux
Essai clinique  Prospective    Niveau de preuve max   Éthique, coût élevé</code></pre><h3>Niveaux de Preuve</h3><ol><li>Méta-analyses et revues systématiques</li><li>Essais randomisés contrôlés (ERC)</li><li>Études de cohorte</li><li>Études cas-témoins</li><li>Études transversales</li><li>Opinions d\'experts</li></ol><h3>Application en Afrique</h3><p>Le paludisme en Afrique subsaharienne a été étudié principalement par cohortes prospectives — permettant d\'établir le lien entre moustiquaires imprégnées et réduction de mortalité infantile.</p>',
'texte', NULL, 3, 30),

(@m2, 'Systèmes de Surveillance Épidémiologique',
'<h2>Surveiller pour Anticiper</h2><p>La surveillance épidémiologique permet de détecter précocement les épidémies et d\'orienter les politiques de santé.</p><h3>Types de Surveillance</h3><ul><li><strong>Passive</strong> : Déclaration par les soignants (maladies à déclaration obligatoire)</li><li><strong>Active</strong> : Collecte proactive de données par les équipes de santé</li><li><strong>Sentinelle</strong> : Réseau de sites représentatifs pour la grippe, HIV, etc.</li><li><strong>Évènementielle</strong> : Signalement d\'événements inhabituels (rumeurs, médias)</li></ul><h3>IDSR : Surveillance Intégrée en Afrique</h3><pre><code>Integrated Disease Surveillance and Response (OMS/CDC)

Maladies prioritaires au Sénégal :
- Choléra               - Méningite à méningocoque
- Fièvre hémorragique   - Rougeole / Polio
- Paludisme grave       - Rage (animal)
- Dengue                - COVID-19

Seuil d\'alerte : 1 cas = alerte immédiate (pour maladies éradiquées)
                 Taux dépasse seuil saisonnier = investigation</code></pre>',
'texte', NULL, 1, 25),

(@m2, 'Investigation d\'une Épidémie',
'<h2>Les 10 Étapes d\'une Investigation de Terrain</h2><pre><code>1. SE PRÉPARER : Équipe, matériel, protocole, coordination
2. CONFIRMER LE DIAGNOSTIC : Tests de laboratoire, critères cliniques
3. ÉTABLIR L\'EXISTENCE D\'UNE ÉPIDÉMIE : Comparer aux taux habituels
4. DÉFINIR ET IDENTIFIER LES CAS : Critères cliniques + biologiques + épi
5. DÉCRIRE EN TEMPS, LIEU, PERSONNE
   - Temps   : Courbe épidémique (source commune vs propagée)
   - Lieu    : Carte de distribution géographique
   - Personne: Âge, sexe, profession, comportements à risque
6. FORMULER DES HYPOTHÈSES sur la source et le mode de transmission
7. TESTER LES HYPOTHÈSES (études analytiques)
8. METTRE EN PLACE DES MESURES DE CONTRÔLE
9. COMMUNIQUER LES RÉSULTATS
10. MAINTENIR LA SURVEILLANCE</code></pre><h3>Courbe Épidémique : Interprétation</h3><pre><code>Source commune ponctuelle → Pic unique, incubation identifiable
Source commune continue  → Plateau prolongé
Source propagée          → Série de pics successifs (épidémie humain-à-humain)</code></pre>',
'texte', NULL, 2, 30),

(@m2, 'Riposte aux Épidémies et Communication de Risque',
'<h2>Riposte Efficace : Technique + Communication</h2><h3>Stratégies de Contrôle</h3><ul><li><strong>Isolement</strong> : Séparer les malades</li><li><strong>Quarantaine</strong> : Isoler les personnes exposées (COVID-19 : 14 jours)</li><li><strong>Vaccination en anneau</strong> : Vacciner les contacts des cas (Ebola, variole)</li><li><strong>Traitement de masse</strong> : Antipaludiques, vermifuges scolaires</li><li><strong>Désinfection</strong> : Eau de boisson, surfaces, matières fécales</li></ul><h3>Communication de Risque</h3><pre><code>Principes OMS pour la communication en épidémie :
1. RAPIDITÉ : Communiquer tôt, même avec peu d\'information
2. TRANSPARENCE : Dire ce qu\'on sait ET ce qu\'on ne sait pas
3. RESPECT : Adapter le message aux communautés
4. ÉCOUTE : Prendre en compte les rumeurs et les peurs

Format d\'un message de risque :
✅ CE QUI SE PASSE (faits)
✅ CE QUE NOUS FAISONS (actions)
✅ CE QUE VOUS DEVEZ FAIRE (recommandations claires)
✅ OÙ OBTENIR PLUS D\'INFORMATIONS</code></pre>',
'texte', NULL, 3, 25),

(@m3, 'Maladies Prioritaires en Afrique Subsaharienne',
'<h2>Le Fardeau des Maladies : Paludisme, VIH, Tuberculose</h2><h3>Paludisme</h3><pre><code>Plasmodium falciparum : 90% des cas mortels en Afrique
Vecteur : Anopheles femelle (piqûre nocturne)
Symptômes : Fièvre, frissons, céphalées, vomissements

Prévention :
• Moustiquaires imprégnées d\'insecticide longue durée (MILD)
• Pulvérisation intradomiciliaire
• Chimioprévention du paludisme saisonnier (enfants)
• Vaccin RTS,S/AS01 (Mosquirix) — recommandé OMS depuis 2021

Traitement : Artémisinine-based Combination Therapy (ACT)</code></pre><h3>Tuberculose</h3><pre><code>1,6 million de décès/an (2021) — 95% dans pays à revenu faible
Co-infection VIH-TB : 25% des décès TB

Traitement standard DOTS :
Phase intensive (2 mois) : HRZE
Phase continuation (4 mois) : HR
(H=Isoniazide, R=Rifampicine, Z=Pyrazinamide, E=Éthambutol)</code></pre>',
'texte', NULL, 1, 35),

(@m3, 'Agents Communautaires de Santé',
'<h2>Le Rôle Clé des Agents Communautaires (AC)</h2><p>En Afrique, les agents communautaires sont souvent le premier contact de santé pour les populations rurales.</p><h3>Compétences des AC</h3><ul><li>Dépistage communautaire (malnutrition MUAC, paludisme TDR)</li><li>Référence et contre-référence vers structures sanitaires</li><li>Promotion de la santé et changement de comportement</li><li>Surveillance épidémiologique de base</li><li>Distribution de médicaments essentiels (SRO, Zinc, Artemether)</li></ul><h3>Programme PNDS Sénégal</h3><pre><code>Ratio cible OMS : 1 agent communautaire / 500 habitants
Sénégal 2023 : ~15 000 relais communautaires (bajenu gox)
Formation : 5 jours initiale + recyclages semestriels

Activités prioritaires :
- Consultation préscolaire mensuelle
- CPN (Consultation Prénatale) à domicile
- Suivi croissance enfants < 5 ans
- Promotion allaitement maternel exclusif</code></pre>',
'texte', NULL, 2, 25),

(@m3, 'Promotion de la Santé et Changement de Comportement',
'<h2>Changer les Comportements : Science et Pratique</h2><p>La communication pour le changement de comportement (CCC) est l\'outil fondamental de la santé communautaire.</p><h3>Modèle COMBI (OMS)</h3><pre><code>Communication for Behavioural Impact

1. OBJECTIF COMPORTEMENTAL précis
   → "Les mères laveront les mains au savon avant de nourrir l\'enfant"
   (Pas : "sensibiliser à l\'hygiène")

2. ANALYSE DE SITUATION
   → Pourquoi n\'adoptent-ils pas le comportement ?
   → Obstacles : savon coûteux, point d\'eau éloigné, croyances culturelles

3. STRATÉGIE MULTI-CANAUX
   → Causeries communautaires (grins, marchés, mosquées)
   → Radio communautaire en langue locale
   → Champions communautaires (leaders religieux, femmes respectées)
   → Démonstrations pratiques

4. INDICATEURS
   → % ménages ayant du savon à la station de lavage
   → % mères déclarant se laver les mains (observation directe)</code></pre>',
'texte', NULL, 3, 28);

-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Gestion des Systèmes de Santé en Afrique
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Systèmes de Santé%' LIMIT 1);

INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Architecture des Systèmes de Santé', 1, 'Composantes, financement et gouvernance des systèmes de santé africains'),
(@fid, 'Gestion des Ressources en Santé', 2, 'Ressources humaines, médicaments essentiels et chaîne d\'approvisionnement'),
(@fid, 'Couverture Santé Universelle', 3, 'Financement, assurance maladie et accès aux soins');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Les 6 Piliers du Système de Santé (OMS)',
'<h2>Comprendre l\'Architecture d\'un Système de Santé</h2><p>L\'OMS a défini 6 composantes fondamentales (building blocks) d\'un système de santé performant.</p><h3>Les 6 Building Blocks</h3><pre><code>1. PRESTATION DE SERVICES
   → Accessibilité, qualité, sécurité des soins
   → Pyramide : communauté → poste santé → centre santé → hôpital

2. RESSOURCES HUMAINES
   → Médecins, infirmiers, sages-femmes, techniciens
   → Sénégal : 0,12 médecin/1000 hab (OMS recommande ≥ 1)

3. INFORMATION SANITAIRE
   → Données vitales, statistiques sanitaires, recherche

4. PRODUITS MÉDICAUX ET TECHNOLOGIES
   → Médicaments essentiels, vaccins, équipements

5. FINANCEMENT
   → Sources, protection contre risques financiers

6. LEADERSHIP ET GOUVERNANCE
   → Politiques, réglementation, responsabilité</code></pre>',
'texte', NULL, 1, 30),

(@m1, 'Organisation Sanitaire au Sénégal',
'<h2>La Pyramide Sanitaire Sénégalaise</h2><pre><code>NIVEAU NATIONAL
├── Ministère de la Santé et de l\'Action Sociale
├── Directions centrales (DGSSP, DPM, DLSI...)
└── Hôpitaux nationaux (CHNU Fann, Principal, Aristide Le Dantec)

NIVEAU RÉGIONAL (14 régions)
├── Médecin Chef de Région (MCR)
└── Hôpitaux régionaux

NIVEAU DISTRICT (76 districts)
├── Médecin Chef de District (MCD)
├── Centres de Santé (CS)
└── Postes de Santé (PS)

NIVEAU COMMUNAUTAIRE
├── Cases de Santé
└── Relais Communautaires (Bajenu Gox)</code></pre><h3>Politique Sectorielle de Santé 2019-2028</h3><p>Le PNDS (Plan National de Développement Sanitaire) couvre :</p><ul><li>Réduction mortalité maternelle et infantile</li><li>Couverture santé universelle</li><li>Renforcement surveillance épidémiologique</li><li>Développement infrastructure sanitaire</li></ul>',
'texte', NULL, 2, 25),

(@m1, 'Indicateurs de Performance des Systèmes de Santé',
'<h2>Mesurer la Performance : Indicateurs Clés</h2><h3>Indicateurs de Santé Maternelle et Infantile</h3><pre><code>TMM  (Taux Mortalité Maternelle)
     = Décès maternels / 100 000 naissances vivantes
     Sénégal 2021 : ~261 (ODD cible : < 70 d\'ici 2030)

TMN  (Taux Mortalité Néonatale)
     = Décès 0-28 jours / 1000 naissances vivantes
     Sénégal : 27

TMI  (Taux Mortalité Infantile)
     = Décès < 1 an / 1000 naissances vivantes
     Sénégal : 33

TM5  (Taux Mortalité Moins de 5 ans)
     = Décès < 5 ans / 1000 naissances vivantes
     Sénégal : 43 (Cible ODD : < 25)</code></pre><h3>Indicateurs de Couverture</h3><ul><li>CPN4+ : % femmes enceintes ayant fait 4+ consultations prénatales</li><li>Accouchement assisté : % naissances en présence d\'agent qualifié</li><li>Couverture vaccinale DTC3-HepB-Hib : % enfants 12-23 mois</li></ul>',
'texte', NULL, 3, 30),

(@m2, 'Ressources Humaines pour la Santé',
'<h2>Gérer le Capital Humain en Santé</h2><p>La crise des ressources humaines pour la santé (RHS) est le principal obstacle aux systèmes de santé africains.</p><h3>Défis RHS en Afrique</h3><ul><li><strong>Pénurie</strong> : Sénégal 0,12 médecin/1000 (besoin OMS : 1/1000)</li><li><strong>Mal-distribution</strong> : 80% des médecins en zones urbaines</li><li><strong>Fuite des cerveaux</strong> : 50% médecins formés partent à l\'étranger</li><li><strong>Démotivation</strong> : Salaires bas, conditions précaires</li></ul><h3>Stratégies de Rétention</h3><pre><code>Incitations financières :
→ Prime d\'éloignement (zones rurales)
→ Logement de fonction
→ Indemnités de risque (maladies infectieuses)

Incitations non-financières :
→ Formation continue et spécialisation
→ Équipement et médicaments disponibles
→ Supervision de qualité
→ Reconnaissance et progression de carrière</code></pre>',
'texte', NULL, 1, 25),

(@m2, 'Gestion des Médicaments Essentiels',
'<h2>Assurer la Disponibilité des Médicaments</h2><p>L\'OMS a établi une liste de médicaments essentiels (LME) — ceux nécessaires pour couvrir les besoins de santé prioritaires d\'une population.</p><h3>Chaîne d\'Approvisionnement Pharmaceutique</h3><pre><code>FABRICANTS → CENTRALE D\'ACHAT (PNA Sénégal) → DÉPÔTS RÉGIONAUX → STRUCTURES SANITAIRES

Points critiques :
→ Ruptures de stock : 30-40% des structures en Afrique
→ Faux médicaments : 10-30% du marché pharmaceutique africain
→ Péremption : gestion FIFO (First In, First Out)
→ Chaîne de froid : vaccins, insuline (2-8°C)</code></pre><h3>Outils de Gestion des Stocks</h3><pre><code>CMM = Consommation Mensuelle Moyenne
      = Total consommé sur période / Nombre de mois

SMR = Stock Minimum de Réapprovisionnement
    = CMM × Délai de livraison (mois)

SMS = Stock Maximum de Sécurité
    = CMM × (Délai livraison + Fréquence commande + 1 mois sécurité)</code></pre>',
'texte', NULL, 2, 28),

(@m2, 'Qualité des Soins et Accréditation',
'<h2>Améliorer la Qualité des Soins : Méthodes et Outils</h2><h3>Cycle PDCA (Plan-Do-Check-Act)</h3><pre><code>PLANIFIER → FAIRE → VÉRIFIER → AGIR
    ↑                               │
    └───────────────────────────────┘
Amélioration continue de la qualité

Exemple : Réduire les infections liées aux soins
P : Analyser causes (hygiène mains, stérilisation)
D : Former le personnel, afficher protocoles
C : Audits observationnels mensuels
A : Corriger si taux infections > seuil</code></pre><h3>Indicateurs Qualité</h3><ul><li><strong>Structure</strong> : Disponibilité médicaments, équipements, personnel qualifié</li><li><strong>Processus</strong> : Respect des protocoles cliniques, taux de vaccination</li><li><strong>Résultats</strong> : Taux de mortalité, complications, satisfaction patients</li></ul><h3>Accréditation ISO 9001 et Joint Commission</h3><p>De plus en plus d\'hôpitaux africains (Aga Khan Nairobi, Albert Royer Dakar) visent l\'accréditation internationale pour attirer les patients de la sous-région.</p>',
'texte', NULL, 3, 25),

(@m3, 'Couverture Santé Universelle : Principes',
'<h2>La CSU : Un Droit, Pas un Privilège</h2><p>La Couverture Santé Universelle (CSU) signifie que tout individu peut obtenir les services de santé dont il a besoin sans subir de difficultés financières.</p><h3>Le Cube de la CSU</h3><pre><code>3 dimensions :
1. POPULATION COUVERTE    → Qui est inclus ? (tout le monde !)
2. SERVICES COUVERTS      → Quelles prestations ?
3. PROTECTION FINANCIÈRE  → Quel reste-à-charge ? (< 20% recommandé)

Dépenses catastrophiques : quand un ménage dépense > 40% de ses
revenus disponibles pour la santé → appauvrissement</code></pre><h3>Situation en Afrique</h3><pre><code>Sénégal :
• Plan pour la Couverture Maladie Universelle (CMU) depuis 2013
• Gratuité : dialyse, césarienne, prise en charge VIH/SIDA
• Mutuelles de santé communautaires
• CNAM (Caisse Nationale d\'Assurance Maladie) pour secteur formel

Couverture effective 2023 : ~40% population</code></pre>',
'texte', NULL, 1, 30),

(@m3, 'Financement de la Santé en Afrique',
'<h2>Mécanismes de Financement : Diversifier les Sources</h2><h3>Sources de Financement</h3><pre><code>PUBLIQUES :
→ Budget État (impôts, taxes)
→ Aide publique au développement (APD)
→ Fonds Mondial (VIH, TB, Paludisme)
→ GAVI (vaccins)

PRIVÉES :
→ Assurances commerciales (élites urbaines)
→ Mutuelles communautaires
→ Paiement direct (out-of-pocket) — encore 50%+ en Afrique

INNOVANTES :
→ Taxes sur tabac/alcool/sodas
→ Diaspora bonds (Rwanda, Ghana)
→ Impact investing santé</code></pre><h3>Résultats par Financement (OMS)</h3><pre><code>Dépenses santé/habitant nécessaires pour soins de base : 86 $/an
Dépenses Sénégal 2022 : ~65 $/hab/an
Dépenses France 2022  : ~4 500 $/hab/an</code></pre>',
'texte', NULL, 2, 25),

(@m3, 'Innovation en Santé Numérique pour l\'Afrique',
'<h2>La e-Santé : Révolutionner l\'Accès aux Soins</h2><p>Les technologies mobiles permettent de contourner les infrastructures insuffisantes et d\'atteindre les populations rurales.</p><h3>Applications en Afrique</h3><ul><li><strong>mHealth</strong> : SMS rappels vaccination, suivi grossesse (mSakhi, Mhealth Nigeria)</li><li><strong>Télémédecine</strong> : Consultation à distance (Zoom + stéthoscope connecté)</li><li><strong>DHIS2</strong> : Logiciel de gestion données santé utilisé dans 73 pays africains</li><li><strong>Drones médicaux</strong> : Zipline au Rwanda — livraison sang et vaccins en zones rurales</li></ul><h3>Programme DHIS2 au Sénégal</h3><pre><code>District Health Information System 2

Données collectées :
→ Consultations curatives par maladie
→ Couverture vaccinale
→ Accouchements et mortalité maternelle
→ Stocks médicaments

Niveaux : case de santé → poste → district → région → national
Visualisation : tableaux de bord temps réel, cartographie</code></pre>',
'texte', NULL, 3, 28);

-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Comptabilité Générale SYSCOHADA
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%SYSCOHADA%' OR Libelle LIKE '%Comptabilité%' LIMIT 1);

INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Fondements du SYSCOHADA Révisé', 1, 'Plan comptable, principes comptables et organisation des comptes'),
(@fid, 'Enregistrement Comptable et Journaux', 2, 'Techniques de saisie comptable, journaux obligatoires et grand-livre'),
(@fid, 'États Financiers Annuels', 3, 'Bilan, compte de résultat, TAFIRE et notes annexes');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Introduction au SYSCOHADA Révisé',
'<h2>Le SYSCOHADA : Norme Comptable des 17 États Membres</h2><p>Le Système Comptable OHADA (SYSCOHADA) est le référentiel comptable obligatoire dans les 17 pays membres de l\'OHADA. Il a été révisé en 2017 pour intégrer les évolutions des normes internationales (IFRS).</p><h3>Pays Membres OHADA</h3><p>Sénégal, Côte d\'Ivoire, Mali, Burkina Faso, Guinée, Togo, Bénin, Niger, Cameroun, Gabon, Tchad, RCA, Congo, RDC, Guinée-Équatoriale, Guinée-Bissau, Comores.</p><h3>Principes Comptables Fondamentaux</h3><ul><li><strong>Prudence</strong> : Ne pas anticiper les profits, provisionner les risques</li><li><strong>Permanence des méthodes</strong> : Cohérence d\'une année à l\'autre</li><li><strong>Coût historique</strong> : Enregistrer au coût d\'acquisition</li><li><strong>Continuité d\'exploitation</strong> : L\'entreprise continuera à fonctionner</li><li><strong>Indépendance des exercices</strong> : Charges et produits rattachés à leur période</li></ul>',
'texte', NULL, 1, 30),

(@m1, 'Le Plan Comptable SYSCOHADA',
'<h2>Organisation des Comptes : Classes 1 à 9</h2><pre><code>CLASSE 1 : COMPTES DE RESSOURCES DURABLES
  10 - Capital
  11 - Réserves
  12 - Report à nouveau
  13 - Résultat net de l\'exercice
  16 - Emprunts et dettes financières diverses

CLASSE 2 : COMPTES D\'ACTIF IMMOBILISÉ
  21 - Immobilisations incorporelles (brevets, logiciels)
  22/23 - Terrains et constructions
  24/25 - Matériels et mobiliers
  26 - Titres de participation
  28 - Amortissements (comptes soustractifs)

CLASSE 3 : COMPTES DE STOCKS
  31 - Marchandises
  32 - Matières premières
  35 - Produits finis

CLASSE 4 : COMPTES DE TIERS
  40 - Fournisseurs et comptes rattachés
  41 - Clients et comptes rattachés
  44 - État et collectivités publiques (TVA, impôts)

CLASSE 5 : COMPTES DE TRÉSORERIE
  51 - Banques
  52 - Établissements financiers
  57 - Caisse

CLASSE 6 : CHARGES DES ACTIVITÉS ORDINAIRES
CLASSE 7 : PRODUITS DES ACTIVITÉS ORDINAIRES
CLASSE 8 : AUTRES CHARGES ET PRODUITS (HAO)
CLASSE 9 : COMPTES DE LA COMPTABILITÉ ANALYTIQUE</code></pre>',
'texte', NULL, 2, 35),

(@m1, 'La Partie Double : Principe Fondamental',
'<h2>Le Mécanisme de la Partie Double</h2><p>Chaque opération comptable affecte au moins deux comptes : un débit et un crédit d\'égal montant.</p><h3>Règle de Fonctionnement des Comptes</h3><pre><code>COMPTES D\'ACTIF          COMPTES DE PASSIF
   DÉBIT   CRÉDIT            DÉBIT   CRÉDIT
Augmente  Diminue          Diminue  Augmente

COMPTES DE CHARGES        COMPTES DE PRODUITS
   DÉBIT   CRÉDIT            DÉBIT   CRÉDIT
Augmente  Diminue          Diminue  Augmente</code></pre><h3>Exemple : Achat de Marchandises 500 000 FCFA au Comptant</h3><pre><code>Analyse :
→ Stock marchandises augmente de 500 000 → Débit compte 31
→ Caisse diminue de 500 000 → Crédit compte 57

Écriture :
31 - Marchandises          500 000 │
     à 57 - Caisse                 │ 500 000
"Achat marchandises"</code></pre><h3>Exemple : Vente de Services 1 200 000 FCFA</h3><pre><code>41 - Clients              1 200 000 │
     à 706 - Prestations serv.      │ 1 200 000
     à 4431 - TVA collectée (18%)   │   216 000
     (HT = 1 017 000 | TVA = 183 000 — si TVA applicable)</code></pre>',
'texte', NULL, 3, 40),

(@m2, 'Les Journaux Obligatoires SYSCOHADA',
'<h2>Organisation des Enregistrements Comptables</h2><h3>Journaux Obligatoires</h3><pre><code>JOURNAL DES ACHATS (JA)
→ Toutes les factures fournisseurs
→ Classe 6 (charges) + Classe 4 (dettes fournisseurs)

JOURNAL DES VENTES (JV)
→ Toutes les factures clients
→ Classe 7 (produits) + Classe 4 (créances clients)

JOURNAL DE CAISSE (JC)
→ Toutes les opérations espèces
→ Compte 57 (Caisse)

JOURNAL DE BANQUE (JB)
→ Toutes les opérations bancaires
→ Compte 521 (Banque)

JOURNAL DES OPÉRATIONS DIVERSES (JOD)
→ Paie, amortissements, provisions, régularisations</code></pre><h3>Modèle de Grand-Livre</h3><pre><code>Compte 41 - CLIENTS
Date       │ Libellé          │ Débit      │ Crédit
-----------|------------------|------------|----------
01/03/2024 │ Facture n°125    │ 590 000    │
15/03/2024 │ Règlement client │            │ 590 000
Solde      │                  │     0      │</code></pre>',
'texte', NULL, 1, 35),

(@m2, 'TVA et Déclarations Fiscales au Sénégal',
'<h2>Maîtriser la TVA en Comptabilité</h2><h3>Mécanisme de la TVA</h3><pre><code>TVA collectée  = TVA sur ventes (DÉBIT 4431)
TVA déductible = TVA sur achats (CRÉDIT 4441)

TVA à décaisser = TVA collectée - TVA déductible

Exemple (mois de mars) :
TVA collectée sur ventes : 1 800 000 FCFA
TVA déductible sur achats: 1 200 000 FCFA
TVA à payer à la DGI     :   600 000 FCFA

Taux TVA Sénégal : 18% (taux normal)
                   10% (hôtellerie, tourisme)
                    0% (exportations, médicaments, produits de base)</code></pre><h3>Déclaration Mensuelle</h3><pre><code>Délai : avant le 15 du mois suivant (via e-impôts.sn)
Formulaire : Déclaration TVA mensuelle

Échéancier fiscal FCFA :
Impôt sur Sociétés (IS) : 30% du bénéfice imposable
  → Acomptes trimestriels (mars, juin, sept, déc)
Contribution Économique Locale (CEL) : selon CA</code></pre>',
'texte', NULL, 2, 30),

(@m2, 'Opérations de Clôture et Régularisations',
'<h2>Préparer la Clôture Annuelle</h2><h3>Travaux d\'Inventaire</h3><pre><code>1. INVENTAIRE PHYSIQUE DES STOCKS
   Comptage réel → Valorisation au coût moyen pondéré (CMP)
   Si valeur actuelle < coût → Dépréciation (provision)

2. RÉGULARISATION DES CHARGES ET PRODUITS
   Charges constatées d\'avance (CCA) :
     Ex : assurance payée en nov pour nov-oct suivant
     D/ 476 - Charges constatées d\'avance
     C/ 625 - Primes d\'assurance

   Charges à payer (CAP) :
     Ex : intérêts courus non encore facturés
     D/ 661 - Intérêts des emprunts
     C/ 1661 - Intérêts courus

3. DOTATIONS AUX AMORTISSEMENTS
   Méthode linéaire : Valeur brute / Durée de vie
   Ex : Ordinateur 600 000 FCFA, durée 3 ans
   Dotation annuelle = 200 000 FCFA
   D/ 6813 - Dotation amortissements immobilisations corp.
   C/ 2831 - Amortissement matériel informatique</code></pre>',
'texte', NULL, 3, 40),

(@m3, 'Le Bilan SYSCOHADA',
'<h2>Lire et Construire un Bilan</h2><p>Le bilan est une photographie du patrimoine de l\'entreprise à la date de clôture (31/12 généralement).</p><h3>Structure du Bilan SYSCOHADA</h3><pre><code>ACTIF                          PASSIF
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ACTIF IMMOBILISÉ               CAPITAUX PROPRES
  Imm. incorporelles              Capital social
  Imm. corporelles                Réserves
  Imm. financières                Résultat de l\'exercice
  (-) Amortissements
                                 DETTES FINANCIÈRES
ACTIF CIRCULANT                  Emprunts long terme
  Stocks
  Créances clients              PASSIF CIRCULANT
  Autres créances                Dettes fournisseurs
                                 Dettes fiscales
TRÉSORERIE-ACTIF                 Autres dettes
  Banques + Caisse
                               TRÉSORERIE-PASSIF
                                 Découverts bancaires
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TOTAL ACTIF = TOTAL PASSIF     (Principe de la partie double)</code></pre>',
'texte', NULL, 1, 35),

(@m3, 'Le Compte de Résultat SYSCOHADA',
'<h2>Analyser la Performance avec le Compte de Résultat</h2><h3>Structure en Soldes Intermédiaires de Gestion</h3><pre><code>PRODUITS D\'EXPLOITATION (Classe 7)
  Ventes de marchandises (701)
  Prestations de services (706)
  Production stockée / immobilisée

- ACHATS ET VARIATIONS DE STOCKS
= MARGE BRUTE SUR MARCHANDISES

- AUTRES CHARGES D\'EXPLOITATION
  Transports (61), Services extérieurs (62/63)
  Impôts et taxes (64), Charges de personnel (66)

= EXCÉDENT BRUT D\'EXPLOITATION (EBE)
  (Rentabilité opérationnelle avant amortissement)

- Dotations amortissements
= RÉSULTAT D\'EXPLOITATION

+/- RÉSULTAT FINANCIER (produits/charges financiers)
= RÉSULTAT DES ACTIVITÉS ORDINAIRES (RAO)

+/- RÉSULTAT HORS ACTIVITÉS ORDINAIRES (HAO)
= RÉSULTAT AVANT IMPÔT

- Impôt sur les sociétés (IS : 30%)
= RÉSULTAT NET</code></pre>',
'texte', NULL, 2, 35),

(@m3, 'Analyse Financière des États Comptables',
'<h2>Interpréter les Ratios Financiers</h2><h3>Ratios de Liquidité</h3><pre><code>Liquidité générale = Actif circulant / Dettes à court terme
  > 1 : L\'entreprise peut faire face à ses dettes CT
  Norme : 1,5 à 2

Liquidité immédiate = Trésorerie / Dettes à court terme
  Mesure la capacité à payer IMMÉDIATEMENT</code></pre><h3>Ratios de Rentabilité</h3><pre><code>ROE (Return on Equity) = Résultat Net / Capitaux Propres × 100
  Mesure la rentabilité des fonds propres apportés par actionnaires

ROA (Return on Assets) = Résultat Net / Total Actif × 100
  Mesure l\'efficacité d\'utilisation de tous les actifs

Marge nette = Résultat Net / Chiffre d\'Affaires × 100</code></pre><h3>Ratios de Structure</h3><pre><code>Taux d\'endettement = Dettes financières / Capitaux propres
  < 1 : Situation financière saine
  > 2 : Risque financier élevé

Autonomie financière = Capitaux propres / Total passif × 100
  > 33% : Bonne indépendance financière</code></pre>',
'texte', NULL, 3, 35);


-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Finance d'Entreprise et Investissement
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Finance%' LIMIT 1);

INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Analyse Financière et Diagnostic', 1, 'Lire les états financiers et diagnostiquer la santé financière d\'une entreprise'),
(@fid, 'Décisions d\'Investissement', 2, 'VAN, TRI, délai de récupération et choix de projets'),
(@fid, 'Financement et Marchés Financiers', 3, 'Sources de financement, coût du capital et marché boursier africain');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Diagnostic Financier d\'Entreprise',
'<h2>Diagnostiquer la Santé Financière d\'une Entreprise</h2><p>Le diagnostic financier consiste à évaluer la situation d\'une entreprise à partir de ses états financiers pour identifier ses forces, faiblesses et risques.</p><h3>Les 4 Axes du Diagnostic</h3><pre><code>1. ACTIVITÉ ET CROISSANCE
   → Évolution du CA sur 3 ans
   → Progression des marges (brute, d\'exploitation, nette)

2. PROFITABILITÉ
   → EBE / CA (marge d\'EBITDA)
   → Résultat net / CA (marge nette)

3. STRUCTURE FINANCIÈRE
   → Dettes / Capitaux propres (levier financier)
   → Couverture des charges d\'intérêts (EBIT / Intérêts > 3x)

4. LIQUIDITÉ ET SOLVABILITÉ
   → Fonds de Roulement Net Global (FRNG)
   → Besoin en Fonds de Roulement (BFR)
   → Trésorerie Nette = FRNG - BFR</code></pre><h3>Analyse du Fonds de Roulement</h3><pre><code>FRNG = Capitaux Permanents - Actif Immobilisé
BFR  = (Stocks + Créances clients) - (Dettes fournisseurs + Dettes fiscales)
TN   = FRNG - BFR = Banque + Caisse - Découverts

Si TN > 0 : Situation saine
Si TN < 0 : Tension de trésorerie</code></pre>',
'texte', NULL, 1, 35),

(@m1, 'Tableau de Flux de Trésorerie',
'<h2>Analyser les Flux de Trésorerie</h2><p>Le flux de trésorerie (cash flow) est souvent plus fiable que le résultat comptable pour évaluer la vraie santé financière.</p><h3>Les 3 Catégories de Flux</h3><pre><code>FLUX D\'EXPLOITATION (opérationnel)
  = Résultat net
  + Amortissements (charges non-cash)
  +/- Variation du BFR
  → Mesure la capacité à générer du cash par l\'activité

FLUX D\'INVESTISSEMENT
  = Acquisitions immobilisations (-)
  + Cessions immobilisations (+)
  → Mesure les investissements de développement

FLUX DE FINANCEMENT
  = Nouveaux emprunts (+)
  - Remboursements emprunts (-)
  + Augmentation de capital (+)
  - Dividendes versés (-)
  → Mesure comment l\'entreprise finance ses besoins

VARIATION NETTE DE TRÉSORERIE = Σ des 3 flux</code></pre><h3>Free Cash Flow (FCF)</h3><pre><code>FCF = Flux d\'exploitation - Investissements (CAPEX)
Interprétation : Cash disponible pour rembourser dettes OU distribuer dividendes</code></pre>',
'texte', NULL, 2, 30),

(@m1, 'Évaluation d\'Entreprise : Méthodes',
'<h2>Combien Vaut une Entreprise ?</h2><p>L\'évaluation d\'entreprise est cruciale pour les cessions, levées de fonds, fusions-acquisitions.</p><h3>Méthode des DCF (Discounted Cash Flows)</h3><pre><code>Valeur = Σ [FCFt / (1+WACC)^t] + Valeur terminale

WACC (Coût Moyen Pondéré du Capital) :
  = Wd × Kd × (1-T) + We × Ke
  Wd = % dettes, Kd = coût dettes, T = taux IS
  We = % capitaux propres, Ke = coût capitaux propres

Exemple : PME sénégalaise
FCF an 1 = 50M FCFA, croissance 8%/an pendant 5 ans
WACC = 15%
Valeur terminale = FCF5 × (1+g) / (WACC - g) où g = 3% croissance perpétuelle</code></pre><h3>Méthode des Multiples</h3><pre><code>Valeur = EBITDA × Multiple sectoriel
Multiples Africa Tech 2023 : 6x - 12x EBITDA
Multiples Distribution Dakar : 3x - 5x EBITDA

Valeur = PER × Résultat net
(Price Earnings Ratio moyen BRVM 2023 : ~8x)</code></pre>',
'texte', NULL, 3, 35),

(@m2, 'Valeur Actuelle Nette et TRI',
'<h2>Critères de Décision d\'Investissement</h2><h3>Valeur Actuelle Nette (VAN)</h3><pre><code>VAN = -Investissement initial + Σ [Flux net t / (1+r)^t]

Règle de décision :
✅ VAN > 0 → Projet rentable, créateur de valeur
❌ VAN < 0 → Projet destructeur de valeur
Entre 2 projets : choisir VAN la plus élevée

Exemple :
Projet A : Investissement 10M FCFA
Flux annuels : 3M × 5 ans
Taux d\'actualisation : 12%

VAN = -10 + 3/(1.12) + 3/(1.12)² + 3/(1.12)³ + 3/(1.12)⁴ + 3/(1.12)⁵
    = -10 + 2.68 + 2.39 + 2.13 + 1.91 + 1.70
    = -10 + 10.81 = +0.81M FCFA → Projet rentable</code></pre><h3>Taux de Rendement Interne (TRI)</h3><pre><code>Le TRI est le taux r tel que VAN = 0

Règle : Si TRI > Coût du capital → Investir
Si TRI A > TRI B → Préférer A (si projets mutuellement exclusifs)

Délai de récupération (Payback) = Investissement / Flux annuel moyen
Utile en environnement incertain (Afrique : préférence pour liquidité)</code></pre>',
'texte', NULL, 1, 40),

(@m2, 'Gestion du Risque Financier',
'<h2>Identifier et Gérer les Risques Financiers</h2><h3>Types de Risques</h3><ul><li><strong>Risque de liquidité</strong> : Incapacité à faire face aux paiements immédiats</li><li><strong>Risque de crédit</strong> : Clients qui ne paient pas</li><li><strong>Risque de taux</strong> : Hausse des taux d\'intérêt sur emprunts à taux variable</li><li><strong>Risque de change</strong> : Fluctuation du cours des devises (FCFA/USD/EUR)</li><li><strong>Risque opérationnel</strong> : Pannes, fraudes, erreurs de process</li></ul><h3>Gestion du Poste Clients</h3><pre><code>Délai Moyen de Règlement Clients (DMRC) :
= (Créances clients TTC / CA TTC) × 360 jours

DMRC = 45 jours → On attend 45 jours pour être payé

Outils de réduction :
→ Escompte de règlement anticipé (ex : -2% si paiement sous 10 jours)
→ Lettre de change relevé (LCR)
→ Affacturage (cession de créances à une société factor)
→ Caution bancaire pour grands contrats</code></pre>',
'texte', NULL, 2, 30),

(@m2, 'Business Plan Financier',
'<h2>Construire le Volet Financier d\'un Business Plan</h2><h3>Les 3 Tableaux Indispensables</h3><pre><code>1. COMPTE DE RÉSULTAT PRÉVISIONNEL (3 ans)
   Année 1    Année 2    Année 3
   CA    50M   75M   110M
   Charges variables (60%) 30M   45M   66M
   Charges fixes    15M   15M   18M
   EBE    5M   15M   26M
   Amort.  3M    3M    3M
   Résultat net   1.4M   8.4M   16.1M

2. PLAN DE TRÉSORERIE MENSUEL (12 mois)
   Encaissements - Décaissements = Solde mensuel
   → Détecter les mois en tension de trésorerie

3. BILAN DE DÉPART
   Sources de financement :
   → Apport personnel (min 20-30%)
   → Emprunt bancaire (crédit PME BNDE, CNAAS...)
   → Subventions (FONSIS, DER, ADPME...)</code></pre><h3>Seuil de Rentabilité</h3><pre><code>Seuil = Charges fixes / (1 - Charges variables/CA)
Point mort (en jours) = Seuil / CA × 360</code></pre>',
'texte', NULL, 3, 35),

(@m3, 'Sources de Financement des PME Africaines',
'<h2>Financer sa PME au Sénégal et en Afrique</h2><h3>Financement Bancaire Classique</h3><ul><li><strong>BNDE</strong> : Banque Nationale pour le Développement Économique — crédits PME à taux préférentiels</li><li><strong>CNCAS</strong> : Caisse Nationale de Crédit Agricole du Sénégal — secteur agri/pêche</li><li><strong>BOA, Ecobank, CBAO</strong> : Banques commerciales — crédit court terme</li></ul><h3>Financement Alternatif</h3><pre><code>MICROFINANCE :
→ CMS (Crédit Mutuel du Sénégal)
→ PAMECAS, ACEP
→ Taux : 18-36%/an (plus élevé que banques)
→ Cible : très petites entreprises, informel

CAPITAL-RISQUE / STARTUP :
→ Teranga Capital (PME sénégalaises)
→ I&P (Investisseurs & Partenaires)
→ Orange Ventures (FinTech, EdTech)
→ AFDB Startup Fund

CROWDFUNDING :
→ Miimosa (agriculture)
→ Ulule (projets culturels)
→ Semoa (Afrique francophone)</code></pre>',
'texte', NULL, 1, 30),

(@m3, 'La BRVM et les Marchés Financiers Africains',
'<h2>Investir en Bourse en Afrique de l\'Ouest</h2><p>La Bourse Régionale des Valeurs Mobilières (BRVM) est la bourse commune des 8 pays de l\'UEMOA, basée à Abidjan.</p><h3>Structure de la BRVM</h3><pre><code>Marchés :
→ Marché actions (45 sociétés cotées en 2023)
→ Marché obligataire (États + entreprises)

Indices :
→ BRVM 10 : Les 10 valeurs les plus liquides
→ BRVM Composite : Toutes les valeurs

Intervenants :
→ Sociétés de Gestion et d\'Intermédiation (SGI) — courtiers agréés
→ Dépositaire Central/Banque de Règlement (DC/BR)
→ CREPMF (régulateur)</code></pre><h3>Comment Investir à la BRVM</h3><pre><code>1. Ouvrir un compte titres auprès d\'une SGI
   (SGI BNP Paribas Sénégal, NSIA Finance, CGF Bourse...)

2. Passer des ordres d\'achat/vente
   Types d\'ordres : Au marché, Limité, Conditionnel

3. Suivre son portefeuille
   → Dividendes distribués (rendement moyen BRVM : 4-6%)
   → Plus-values potentielles

Risques : Liquidité limitée, volatilité, risque politique sous-régional</code></pre>',
'texte', NULL, 2, 30),

(@m3, 'Finance Islamique et Fintech en Afrique',
'<h2>La Finance Islamique : Une Alternative Croissante</h2><p>Avec 50%+ de population musulmane en Afrique de l\'Ouest, la finance islamique offre des solutions conformes à la Charia (sans intérêt).</p><h3>Produits Islamiques Clés</h3><pre><code>MOURABAHA (vente à tempérament)
→ La banque achète le bien et le revend avec marge fixe
→ Alternative au crédit classique avec intérêt
→ Utilisé pour immobilier, équipements

MOUDARABA (partenariat investissement)
→ Banque apporte le capital, entrepreneur apporte le travail
→ Partage des profits (ratio défini), pertes → banque supporte

IJARA (leasing islamique)
→ Location avec option d\'achat
→ Alternative au crédit-bail classique</code></pre><h3>FinTech Africaines à Connaître</h3><ul><li><strong>Wave</strong> (Sénégal) : Mobile money, plus de 5M utilisateurs — révolutionne les transferts</li><li><strong>Orange Money</strong> : Présent dans 17 pays africains</li><li><strong>M-Pesa</strong> (Kenya) : Référence mondiale du mobile money</li><li><strong>Flutterwave</strong> (Nigeria) : Paiements B2B Afrique</li><li><strong>Djamo</strong> (Côte d\'Ivoire) : Néobanque UEMOA</li></ul>',
'texte', NULL, 3, 28);

-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Droit des Affaires OHADA pour Entrepreneurs
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%OHADA%' OR Libelle LIKE '%Droit des Affaires%' LIMIT 1);

INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Fondements du Droit OHADA', 1, 'Sources du droit, Actes Uniformes et institutions OHADA'),
(@fid, 'Droit des Sociétés OHADA', 2, 'Formes juridiques, constitution et fonctionnement des sociétés'),
(@fid, 'Droit Commercial et Contrats', 3, 'Obligations commerciales, contrats types et résolution des litiges');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Introduction au Droit OHADA',
'<h2>L\'OHADA : Le Droit des Affaires Unifié de l\'Afrique</h2><p>L\'Organisation pour l\'Harmonisation en Afrique du Droit des Affaires (OHADA) a été créée en 1993 par le Traité de Port-Louis. Elle unifie le droit des affaires dans 17 États membres pour sécuriser les investissements.</p><h3>Les 9 Actes Uniformes OHADA</h3><ol><li>Acte Uniforme relatif au Droit Commercial Général (AUDCG)</li><li>Acte Uniforme sur les Sociétés Commerciales (AUSC)</li><li>Acte Uniforme sur les Sûretés (AUS)</li><li>Acte Uniforme sur les Procédures Simplifiées de Recouvrement</li><li>Acte Uniforme sur les Procédures Collectives d\'Apurement du Passif</li><li>Acte Uniforme sur le Droit de l\'Arbitrage</li><li>Acte Uniforme sur les Contrats de Transport de Marchandises par Route</li><li>Acte Uniforme sur les Sociétés Coopératives</li><li>SYSCOHADA (Acte Uniforme sur le Droit Comptable)</li></ol><h3>Institutions OHADA</h3><ul><li><strong>CCJA</strong> : Cour Commune de Justice et d\'Arbitrage (Abidjan) — juridiction suprême</li><li><strong>ERSUMA</strong> : École Régionale Supérieure de la Magistrature (Porto-Novo)</li><li><strong>Secrétariat Permanent</strong> : Yaoundé, Cameroun</li></ul>',
'texte', NULL, 1, 30),

(@m1, 'Le Droit Commercial Général OHADA',
'<h2>Être Commerçant en Droit OHADA</h2><h3>Définition du Commerçant (Art. 2 AUDCG)</h3><p>Est commerçant celui qui accomplit des actes de commerce à titre de profession habituelle.</p><h3>Actes de Commerce</h3><pre><code>ACTES DE COMMERCE PAR NATURE :
→ Achat de biens pour revente
→ Opérations de banque, de bourse
→ Contrats d\'assurance
→ Transport par mer, air, terre (entreprises)
→ Industries extractives, manufactures

ACTES DE COMMERCE PAR LA FORME :
→ Lettre de change
→ Billet à ordre entre commerçants

ACTES DE COMMERCE MIXTES :
→ Actes civils pour l\'une des parties, commerciaux pour l\'autre</code></pre><h3>Registre du Commerce et du Crédit Mobilier (RCCM)</h3><pre><code>Obligations d\'immatriculation :
→ Personnes physiques : RCCM + Numéro IFU (Identifiant Fiscal Unique)
→ Délai : 1 mois après début d\'activité (sinon amende)
→ Au Sénégal : APIX, ADEPME facilitent les démarches
→ Coût création SARL au Sénégal : ~75 000 FCFA (2023)</code></pre>',
'texte', NULL, 2, 25),

(@m1, 'Les Sûretés en Droit OHADA',
'<h2>Garantir ses Créances : Les Sûretés</h2><p>Les sûretés permettent à un créancier de se prémunir contre le risque d\'insolvabilité du débiteur.</p><h3>Sûretés Personnelles</h3><pre><code>CAUTIONNEMENT :
→ Une personne (caution) s\'engage à payer si le débiteur ne paie pas
→ Acte écrit obligatoire, mention manuscrite
→ Types : simple (bénéfice de discussion), solidaire (paiement immédiat)

GARANTIE AUTONOME :
→ Engagement indépendant de la dette principale
→ Paiement sur simple demande écrite
→ Utilisée dans les contrats internationaux</code></pre><h3>Sûretés Réelles</h3><pre><code>HYPOTHÈQUE :
→ Garantie sur immeuble sans dépossession
→ Rang déterminé par ordre d\'inscription au cadastre

GAGE :
→ Garantie sur bien meuble (matériel, véhicule)
→ Avec ou sans dépossession (nantissement sans dépossession)

NANTISSEMENT DU FONDS DE COMMERCE :
→ Met en garantie l\'ensemble du fonds : clientèle, enseigne, bail
→ Sans transfert de propriété ni de possession</code></pre>',
'texte', NULL, 3, 30),

(@m2, 'Les Formes de Sociétés Commerciales OHADA',
'<h2>Choisir la Bonne Forme Juridique</h2><h3>Comparatif des Formes Principales</h3><pre><code>SARL (Société à Responsabilité Limitée)
  Capital minimum : 1 FCFA (révisé 2014)
  Associés : 1 à 50
  Responsabilité : limitée aux apports
  Direction : Gérant(s)
  Idéal pour : PME familiales, startups

SA (Société Anonyme)
  Capital minimum : 10 000 000 FCFA (avec appel public) / 1 000 000 (sans)
  Associés : 1 minimum (SAS possible)
  Direction : Conseil d\'Administration + DG (ou Directoire + Conseil de Surveillance)
  Idéal pour : grandes entreprises, cotation en bourse

SNC (Société en Nom Collectif)
  Responsabilité : ILLIMITÉE et SOLIDAIRE de tous associés
  Idéal pour : professions libérales, petits commerces familiaux
  Risque élevé pour les associés

GIE (Groupement d\'Intérêt Économique)
  But : faciliter l\'activité économique de ses membres
  Idéal pour : coopératives de pêcheurs, groupements agricoles</code></pre>',
'texte', NULL, 1, 35),

(@m2, 'Constitution et Gouvernance d\'une SARL',
'<h2>Créer et Gérer une SARL au Sénégal</h2><h3>Étapes de Constitution</h3><pre><code>1. RÉDIGER LES STATUTS (acte notarié ou sous seing privé)
   Mentions obligatoires :
   → Forme sociale, dénomination, siège social
   → Objet social (activités autorisées)
   → Capital social, parts sociales
   → Identité des associés et apports
   → Durée (max 99 ans)

2. DÉPOSER LE CAPITAL
   → Compte bloqué en banque jusqu\'à immatriculation
   → Attestation de dépôt du notaire

3. IMMATRICULER AU RCCM
   → Tribunal de Commerce de Dakar
   → Documents : statuts + pièce d\'identité + quittance IPRES/CSS

4. PUBLICATIONS LÉGALES
   → Journal d\'annonces légales (JAL)
   → Journal Officiel de la République du Sénégal

5. OBTENIR L\'IFU
   → Direction Générale des Impôts (DGI)</code></pre><h3>Gouvernance de la SARL</h3><ul><li><strong>Gérant</strong> : Pouvoirs les plus larges dans l\'intérêt de la société</li><li><strong>Assemblée Générale Ordinaire (AGO)</strong> : Annuelle, approbation comptes, affectation résultat</li><li><strong>Assemblée Générale Extraordinaire (AGE)</strong> : Modification des statuts, augmentation de capital</li></ul>',
'texte', NULL, 2, 35),

(@m2, 'Procédures Collectives : Restructuration et Liquidation',
'<h2>Difficultés d\'Entreprise : Solutions OHADA</h2><p>L\'Acte Uniforme sur les Procédures Collectives d\'Apurement du Passif (AUPCAP) organise le traitement des entreprises en difficulté.</p><h3>Règlement Préventif</h3><pre><code>Conditions : Difficultés prévisibles mais pas encore en cessation de paiement
Procédure :
→ Requête au Tribunal de Commerce
→ Désignation d\'un expert pour analyser la situation
→ Concordat préventif : accord avec créanciers (délais, remises)
→ Durée max : 3 ans</code></pre><h3>Redressement Judiciaire</h3><pre><code>Conditions : Cessation de paiement avec redressement possible
→ Syndic désigné pour administrer
→ Concordat de redressement (accord créanciers)
→ Moratoire possible : 3 ans max</code></pre><h3>Liquidation des Biens</h3><pre><code>Conditions : Cessation de paiement sans espoir de redressement
Ordre de paiement des créanciers :
1. Super-privilège des salariés (3 derniers mois)
2. Frais de justice
3. Créanciers hypothécaires / gagistes
4. Créanciers chirographaires (par ordre chronologique)</code></pre>',
'texte', NULL, 3, 30),

(@m3, 'Les Contrats Commerciaux Essentiels',
'<h2>Rédiger et Sécuriser ses Contrats</h2><h3>Conditions de Validité d\'un Contrat</h3><pre><code>1. CONSENTEMENT : Accord libre et éclairé des parties
   Vices du consentement : erreur, dol (tromperie), violence → nullité

2. CAPACITÉ : Être majeur, non sous tutelle
   Personnes morales : agir par représentant habilité

3. OBJET : Licite, déterminé ou déterminable
   Objet illicite = nullité absolue

4. CAUSE : Mobile qui justifie l\'engagement
   Cause illicite (fraude) = nullité absolue</code></pre><h3>Contrat de Vente Commerciale</h3><pre><code>Mentions obligatoires :
→ Désignation précise des marchandises
→ Prix (HT + TVA) et modalités de paiement
→ Délais et conditions de livraison (Incoterms si international)
→ Réserve de propriété jusqu\'au paiement complet
→ Clause pénale (indemnité en cas de retard)
→ Attribution de juridiction compétente

INCOTERMS clés (commerce international) :
EXW : Départ usine — acheteur supporte tous les risques
FOB : Franco bord — vendeur jusqu\'au port d\'embarquement
CIF : Coût, Assurance, Fret inclus jusqu\'au port destination
DDP : Livraison droits acquittés — vendeur supporte tout</code></pre>',
'texte', NULL, 1, 35),

(@m3, 'Résolution des Litiges : Arbitrage OHADA',
'<h2>Régler les Conflits Sans Aller aux Tribunaux</h2><p>L\'arbitrage est une alternative aux tribunaux étatiques, souvent préféré en affaires pour sa rapidité, confidentialité et neutralité.</p><h3>Arbitrage CCJA (Centre OHADA)</h3><pre><code>Avantages :
→ Arbitres spécialisés en droit des affaires africain
→ Sentence exécutoire dans les 17 États OHADA
→ Délai moyen : 18 mois (vs 3-5 ans tribunaux)
→ Confidentialité totale

Procédure :
1. Clause compromissoire dans le contrat ou compromis après litige
2. Constitution du tribunal arbitral (1 ou 3 arbitres)
3. Échange de mémoires, audience de plaidoirie
4. Sentence arbitrale (définitive et obligatoire)</code></pre><h3>Clause Type à Insérer dans vos Contrats</h3><pre><code>"Tout différend découlant du présent contrat ou en relation
avec celui-ci sera tranché définitivement suivant le Règlement
d\'Arbitrage de la CCJA, par un ou plusieurs arbitres nommés
conformément à ce Règlement. La langue de la procédure est le
français. Le siège de l\'arbitrage est Abidjan, Côte d\'Ivoire."</code></pre>',
'texte', NULL, 2, 28),

(@m3, 'Propriété Intellectuelle et Protection des Innovations',
'<h2>Protéger ses Créations et Innovations</h2><h3>L\'OAPI : Organisation Africaine de Propriété Intellectuelle</h3><p>L\'OAPI regroupe 17 pays (les mêmes que l\'OHADA + Mauritanie) et délivre des titres de propriété intellectuelle valables dans tous les États membres.</p><h3>Types de Protection</h3><pre><code>BREVET D\'INVENTION (20 ans)
→ Protège les inventions techniques nouvelles
→ Déposer à l\'OAPI + OMPI pour protection mondiale
→ Coût : ~350 000 FCFA pour dépôt OAPI initial

MARQUE DE COMMERCE (10 ans renouvelables)
→ Nom, logo, slogan distinctif
→ Enregistrement OAPI obligatoire pour protection
→ Coût : ~200 000 FCFA
→ Exemple : "Wave" protégé comme marque dans 17 États

DROIT D\'AUTEUR (vie + 70 ans)
→ Automatique à la création (pas besoin de dépôt)
→ Protège : œuvres littéraires, musicales, logiciels, bases de données

MODÈLE D\'UTILITÉ ("petit brevet")
→ Innovations moins inventives mais utiles
→ Durée : 10 ans max, procédure simplifiée</code></pre>',
'texte', NULL, 3, 28);

-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Anglais Professionnel pour le Monde des Affaires
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Anglais%' LIMIT 1);

INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Communication Écrite Professionnelle en Anglais', 1, 'Emails, rapports, présentations et documents professionnels'),
(@fid, 'Communication Orale et Réunions d\'Affaires', 2, 'Réunions, négociations, présentations et appels téléphoniques'),
(@fid, 'Vocabulaire et Anglais Sectoriel', 3, 'Finance, marketing, RH, droit des affaires et technologie en anglais');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Writing Professional Emails in English',
'<h2>Mastering Business Email Communication</h2><p>Email is the primary communication tool in international business. A well-written email reflects your professionalism and accelerates your career.</p><h3>Email Structure</h3><pre><code>SUBJECT LINE : Clear, specific, actionable
  ✅ "Q3 Sales Report — Action Required by Friday"
  ❌ "Important information"

GREETING :
  Formal  : Dear Mr. Diallo, / Dear Ms. Sow,
  Less formal : Hi John, / Hello Sarah,

OPENING LINE :
  → "I hope this email finds you well."
  → "Thank you for your prompt response."
  → "I am writing to follow up on our meeting last Tuesday."

BODY : One main idea per paragraph, be concise

CALL TO ACTION :
  → "Could you please send the contract by Thursday?"
  → "I would appreciate your feedback by end of week."

CLOSING :
  Formal  : Yours sincerely, / Yours faithfully,
  Standard: Best regards, / Kind regards,
  Informal: Best, / Thanks,</code></pre><h3>Common Phrases by Situation</h3><pre><code>REQUESTING    : "I would be grateful if you could..."
APOLOGIZING   : "I sincerely apologize for the delay..."
CONFIRMING    : "I am writing to confirm our meeting on..."
DECLINING     : "Thank you for the offer. Unfortunately, I am unable to..."
FOLLOWING UP  : "I wanted to follow up on my previous email..."</code></pre>',
'texte', NULL, 1, 30),

(@m1, 'Writing Reports and Business Proposals',
'<h2>Structure Your Business Writing for Impact</h2><h3>Executive Summary Structure</h3><pre><code>An executive summary must answer 4 questions in 1 page :
1. WHAT is the problem/opportunity?
2. WHAT did we do/recommend?
3. WHAT were/will be the results?
4. WHAT action is required?

Example opening paragraph :
"This report analyzes the market opportunity for expanding
SeneLearn operations into Côte d\'Ivoire and Ghana. Based on
our research of 500 potential customers, we recommend
launching a pilot program in Abidjan by Q2 2025, projecting
revenues of XOF 150M in year one."</code></pre><h3>Business Proposal Template</h3><pre><code>1. EXECUTIVE SUMMARY (1 page)
2. PROBLEM STATEMENT
   "Our client currently faces [X], which results in [Y cost/impact]"
3. PROPOSED SOLUTION
   "We propose [solution], which will [benefit]"
4. IMPLEMENTATION PLAN
   Phase 1 (Month 1-3) : [deliverables]
   Phase 2 (Month 4-6) : [deliverables]
5. INVESTMENT AND ROI
   "Total investment : XOF X | Expected ROI : X% over 2 years"
6. WHY US (competitive advantage)
7. NEXT STEPS</code></pre>',
'texte', NULL, 2, 28),

(@m1, 'LinkedIn and Professional Online Presence',
'<h2>Building Your Professional Brand in English</h2><h3>LinkedIn Profile Optimization</h3><pre><code>HEADLINE (max 220 characters) :
  ✅ "Finance Manager | SYSCOHADA Expert | Helping West African SMEs Scale"
  ❌ "Finance Manager at Company X"

ABOUT SECTION (2600 chars max) :
  Paragraph 1 : Your expertise + impact in numbers
  Paragraph 2 : What you do and how you help
  Paragraph 3 : Call to action

  Example opener :
  "With 8 years of experience in corporate finance across Senegal
  and Côte d\'Ivoire, I have helped 30+ SMEs optimize their capital
  structure and secure XOF 2B+ in financing."

EXPERIENCE SECTION :
  Use action verbs + metrics :
  ✅ "Reduced monthly close cycle from 15 to 7 days, improving reporting accuracy by 40%"
  ❌ "Responsible for monthly closing"</code></pre><h3>Powerful Action Verbs for CVs</h3><pre><code>LEADERSHIP    : Led, Managed, Directed, Oversaw, Spearheaded
ACHIEVEMENT   : Achieved, Delivered, Generated, Increased, Reduced
CREATION      : Designed, Built, Developed, Launched, Implemented
ANALYSIS      : Analyzed, Evaluated, Identified, Assessed, Researched</code></pre>',
'texte', NULL, 3, 25),

(@m2, 'Running Effective Business Meetings in English',
'<h2>Chairing and Participating in International Meetings</h2><h3>Meeting Vocabulary by Role</h3><pre><code>OPENING THE MEETING :
  "Thank you all for joining. Let\'s get started."
  "The purpose of today\'s meeting is to..."
  "We have 60 minutes. Let\'s stick to the agenda."

MANAGING DISCUSSION :
  "That\'s a great point. Let\'s hear from [Name]."
  "I\'d like to bring us back to the main topic."
  "Let\'s table that discussion for now."
  "Can you elaborate on that?"

REACHING DECISIONS :
  "Are we all aligned on this?"
  "It seems the consensus is..."
  "Let\'s move to a vote on this."

CLOSING :
  "To summarize the action items..."
  "The next step is [X], and [Name] will handle that by [date]."
  "Our next meeting is scheduled for [date]. Thank you all."</code></pre><h3>Video Call Etiquette</h3><ul><li>Test your connection 5 minutes before</li><li>Mute when not speaking</li><li>Use "Could you repeat that?" or "You\'re breaking up"</li><li>Confirm decisions in the chat for clarity</li></ul>',
'texte', NULL, 1, 28),

(@m2, 'Business Negotiations in English',
'<h2>Negotiating Successfully in English</h2><h3>Key Negotiation Phrases</h3><pre><code>OPENING POSITIONS :
  "Our initial offer is..."
  "We were thinking in the range of..."
  "Based on our analysis, we believe the fair value is..."

MAKING CONCESSIONS :
  "We could be flexible on [X] if you could meet us on [Y]."
  "If you could commit to [volume/timeline], we could consider..."
  "That\'s at the high end of our budget. Could you do [X]?"

REJECTING POLITELY :
  "That doesn\'t quite work for us because..."
  "I appreciate the offer, but we\'re not quite there yet."
  "We\'d need to see [X] before we could accept that."

CLOSING THE DEAL :
  "I think we\'re close to an agreement."
  "Let\'s confirm the key points: [X], [Y], [Z]. Do we have a deal?"
  "Subject to contract review, we have an agreement."</code></pre><h3>BATNA — Your Secret Weapon</h3><pre><code>Best Alternative To a Negotiated Agreement
Know your walk-away point before entering any negotiation.
  → What is the minimum you can accept?
  → What will you do if there\'s no deal?
  → The stronger your BATNA, the more confidence you have.</code></pre>',
'texte', NULL, 2, 30),

(@m2, 'Presentations and Public Speaking in English',
'<h2>Delivering Compelling Business Presentations</h2><h3>The PREP Formula for Speaking Points</h3><pre><code>P - POINT    : State your point clearly
R - REASON   : Give the reason/evidence
E - EXAMPLE  : Provide a concrete example
P - POINT    : Restate your point

Example :
"Investing in employee training delivers exceptional ROI (Point).
Research shows trained employees are 34% more productive (Reason).
At SeneLearn, companies that trained their teams saw revenue
increase by 28% within 12 months (Example).
This is why training is not a cost — it\'s a profit driver (Point)."</code></pre><h3>Presentation Phrases</h3><pre><code>INTRODUCING    : "Today I\'d like to share with you..."
TRANSITIONING  : "Moving on to..." / "This brings me to..."
EMPHASIZING    : "The key takeaway here is..."
USING DATA     : "As you can see from this chart..."
INVITING Q&A   : "I\'d be happy to take your questions now."</code></pre><h3>Handling Tough Questions</h3><pre><code>"That\'s an excellent question. Let me address that..."
"I don\'t have that data with me, but I will follow up."
"Could you clarify what you mean by [X]?"</code></pre>',
'texte', NULL, 3, 25),

(@m3, 'Business Finance Vocabulary in English',
'<h2>Master Financial English</h2><h3>Essential Finance Terms</h3><pre><code>INCOME STATEMENT (Compte de Résultat)
  Revenue / Turnover       = Chiffre d\'affaires
  Cost of Goods Sold (COGS)= Coût des marchandises vendues
  Gross Profit             = Marge brute
  Operating Expenses       = Charges d\'exploitation
  EBITDA                   = EBE
  Net Income / Bottom Line = Résultat net

BALANCE SHEET (Bilan)
  Assets                   = Actif
  Liabilities              = Passif/Dettes
  Shareholders\' Equity    = Capitaux propres
  Current Assets           = Actif circulant
  Fixed Assets             = Actif immobilisé
  Accounts Receivable      = Créances clients
  Accounts Payable         = Dettes fournisseurs
  Cash & Cash Equivalents  = Trésorerie</code></pre><h3>Key Financial Ratios in English</h3><pre><code>Return on Investment (ROI)     = Retour sur investissement
Return on Equity (ROE)         = Rentabilité des capitaux propres
Debt-to-Equity Ratio           = Ratio dettes/capitaux propres
Current Ratio                  = Ratio de liquidité générale
Earnings Per Share (EPS)       = Bénéfice par action</code></pre>',
'texte', NULL, 1, 30),

(@m3, 'Marketing and HR English',
'<h2>Sector-Specific Business English</h2><h3>Marketing Vocabulary</h3><pre><code>DIGITAL MARKETING :
  Call-to-Action (CTA)     = Appel à l\'action
  Conversion Rate          = Taux de conversion
  Cost Per Acquisition (CPA)= Coût par acquisition
  Click-Through Rate (CTR) = Taux de clic
  Search Engine Optimization (SEO) = Référencement naturel
  Key Performance Indicator (KPI) = Indicateur de performance clé

CONTENT MARKETING phrases :
  "Our target audience is..."
  "The value proposition is..."
  "We\'re running an A/B test on..."
  "Our customer acquisition cost is..."</code></pre><h3>HR Vocabulary</h3><pre><code>Recruitment & Selection :
  Job Posting              = Offre d\'emploi
  Shortlisting             = Présélection des candidats
  Onboarding               = Intégration des nouveaux employés
  Performance Review       = Entretien d\'évaluation

Key HR phrases :
  "We are looking for a self-starter who..."
  "The role reports directly to the CEO."
  "Competitive compensation package including..."
  "We foster a collaborative work environment."</code></pre>',
'texte', NULL, 2, 28),

(@m3, 'Legal and Tech English for Business',
'<h2>Navigating Legal and Technical English</h2><h3>Legal English Essentials</h3><pre><code>CONTRACT LANGUAGE :
  Whereas              = Considérant que (preamble)
  Hereinafter          = Ci-après dénommé
  Notwithstanding      = Nonobstant / Malgré
  In witness whereof   = En foi de quoi (signature clause)
  Force majeure        = Cas de force majeure
  Indemnification      = Indemnisation
  Governing Law        = Droit applicable
  Jurisdiction         = Compétence juridictionnelle

INTELLECTUAL PROPERTY :
  Trademark            = Marque déposée
  Copyright            = Droit d\'auteur
  Patent               = Brevet
  Non-Disclosure Agreement (NDA) = Accord de confidentialité
  Intellectual Property Rights (IPR) = Droits de propriété intellectuelle</code></pre><h3>Tech English for Business Communication</h3><pre><code>COMMON TECH TERMS :
  Scalability     = Capacité de mise à l\'échelle
  Cloud-based     = Basé sur le cloud
  API integration = Intégration API
  Data-driven     = Basé sur les données
  Agile methodology = Méthode agile
  MVP (Minimum Viable Product) = Produit minimum viable
  Tech stack      = Pile technologique</code></pre>',
'texte', NULL, 3, 25);

-- ═══════════════════════════════════════════════════════════════
--  FORMATION : Français Académique et Rédaction Universitaire
-- ═══════════════════════════════════════════════════════════════
SET @fid = (SELECT Formation_ID FROM formation WHERE Libelle LIKE '%Français%' OR Libelle LIKE '%Rédaction%' LIMIT 1);

INSERT INTO module (Formation_ID, Titre, indice_Ordre, Description) VALUES
(@fid, 'Fondements de l\'Écriture Académique', 1, 'Normes et conventions du français académique, rigueur et clarté'),
(@fid, 'Dissertation et Argumentation', 2, 'Structure de la dissertation, argumentation logique et rhétorique'),
(@fid, 'Mémoire, Rapport et Communication Scientifique', 3, 'Rédaction de mémoires, rapports professionnels et articles scientifiques');

SET @m1 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 1 LIMIT 1);
SET @m2 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 2 LIMIT 1);
SET @m3 = (SELECT Module_ID FROM module WHERE Formation_ID = @fid AND indice_Ordre = 3 LIMIT 1);

INSERT INTO lecon (Module_ID, Titre_Lecon, Description, type, URL_Video, Indice_Ordre, duree_minutes) VALUES
(@m1, 'Les Registres de Langue et le Style Académique',
'<h2>Écrire en Français Académique : Principes Fondamentaux</h2><p>Le français académique se distingue par sa rigueur, sa précision et sa neutralité. C\'est la langue des universités, de la recherche et des institutions.</p><h3>Les 4 Registres de Langue</h3><pre><code>REGISTRE FAMILIER (à éviter en contexte académique)
  "Ça marche pas" / "Y\'a un truc qui va pas"

REGISTRE COURANT (communication quotidienne)
  "Cela ne fonctionne pas" / "Il y a un problème"

REGISTRE SOUTENU (académique/formel)
  "Ce mécanisme s\'avère inopérant" / "Un dysfonctionnement est constaté"

REGISTRE TECHNIQUE (spécialisé)
  Vocabulaire propre à chaque discipline</code></pre><h3>Caractéristiques du Style Académique</h3><ul><li><strong>Objectivité</strong> : Éviter le "je", préférer "il convient de", "on peut observer"</li><li><strong>Précision</strong> : Chaque terme doit être défini et utilisé avec rigueur</li><li><strong>Cohésion</strong> : Logique apparente entre les idées</li><li><strong>Prudence</strong> : "il semble que", "nous pouvons supposer que" (nuancer)</li><li><strong>Citation et sourçage</strong> : Toute affirmation doit être étayée</li></ul><h3>Reformulations Utiles</h3><pre><code>Au lieu de "je pense"    → "il apparaît que" / "force est de constater"
Au lieu de "c\'est clair"  → "il est manifeste que" / "il ressort que"
Au lieu de "beaucoup"    → "un nombre significatif de" / "une proportion importante"
Au lieu de "mais"        → "néanmoins" / "toutefois" / "or"</code></pre>',
'texte', NULL, 1, 30),

(@m1, 'Grammaire Avancée et Syntaxe Académique',
'<h2>Maîtriser la Grammaire pour l\'Écriture Savante</h2><h3>La Phrase Complexe Académique</h3><pre><code>Structures à maîtriser :

1. SUBORDONNÉE RELATIVE :
   "Le taux de scolarisation, qui constitue un indicateur majeur
   du développement humain, a progressé de 12% depuis 2015."

2. PARTICIPIALE ABSOLUE :
   "Les conditions socio-économiques étant défavorables,
   l\'accès à l\'éducation demeure inégal."

3. INCISE EXPLICATIVE :
   "Cette théorie — initialement formulée par Bourdieu (1979)
   et reprise par de nombreux chercheurs — reste d\'actualité."

4. TOURNURE IMPERSONNELLE :
   "Il importe de souligner que..." / "Il convient d\'analyser..."</code></pre><h3>Pièges Grammaticaux Fréquents</h3><pre><code>ACCORD DU PARTICIPE PASSÉ :
  ✅ "Les données que j\'ai recueillies" (COD avant avoir)
  ✅ "Les théories se sont développées" (verbe pronominal)

SUBJONCTIF vs INDICATIF :
  Subjonctif après : bien que, quoique, pour que, à moins que
  ✅ "Bien que les résultats soient probants..."

ORTHOGRAPHE DÉLICATE :
  ✅ Un événement (accent grave) / ✅ Dans ce cas-là (tiret)
  ✅ Quant à (et non "quand à")  / ✅ A priori (sans accent)</code></pre>',
'texte', NULL, 2, 35),

(@m1, 'Citations, Références et Lutte contre le Plagiat',
'<h2>Citer Correctement et Éviter le Plagiat</h2><p>Le plagiat est une faute académique grave. Apprendre à citer correctement est une compétence fondamentale.</p><h3>Définition du Plagiat</h3><ul><li>Copier sans guillemets ni référence</li><li>Paraphraser sans citer la source</li><li>Soumettre le travail d\'un autre comme le sien</li><li>Auto-plagiat : resoumettre son propre travail antérieur</li></ul><h3>Styles de Citation</h3><pre><code>STYLE APA (sciences sociales, psychologie) :
  Dans le texte : (Sarr, 2021, p. 45)
  Bibliographie : Sarr, M. (2021). Titre. Éditeur.

STYLE MLA (littérature, arts) :
  Dans le texte : (Diallo 78)
  Bibliographie : Diallo, A. Titre. Éditeur, 2020.

STYLE VANCOUVER (médecine) :
  Dans le texte : [1], [2]
  Numérotation par ordre d\'apparition

STYLE FOOTNOTE / IBID (droit, histoire) :
  Note de bas de page numérotée
  Ibid. (même source, page différente)</code></pre><h3>Paraphrase Efficace</h3><pre><code>ORIGINAL : "La mondialisation a accentué les inégalités entre pays développés
et pays en développement." (Stiglitz, 2002)

MAUVAISE PARAPHRASE : "La mondialisation a augmenté les inégalités entre
pays riches et pays pauvres (Stiglitz, 2002)."
→ Trop proche de l\'original

BONNE PARAPHRASE : "Comme le souligne Stiglitz (2002), le processus d\'intégration
économique mondiale a eu pour effet d\'amplifier les écarts de richesse entre
les nations industrialisées et celles du Sud global."</code></pre>',
'texte', NULL, 3, 30),

(@m2, 'La Dissertation : Méthode et Structure',
'<h2>La Dissertation Académique : Un Art Qui S\'Apprend</h2><p>La dissertation est l\'exercice roi de l\'enseignement supérieur francophone. Elle évalue la capacité à problématiser, argumenter et structurer une pensée.</p><h3>Les 3 Temps de la Dissertation</h3><pre><code>1. ANALYSER LE SUJET (20% du temps)
   → Reformuler le sujet en ses propres mots
   → Identifier les termes clés à définir
   → Dégager la question centrale (problématique)
   → Inventaire des idées, arguments, exemples

2. CONSTRUIRE LE PLAN (10% du temps)
   → Plan thématique (courant | mais | donc)
   → Plan dialectique (thèse | antithèse | synthèse)
   → Plan analytique (causes | manifestations | solutions)

3. RÉDIGER (70% du temps)
   → Introduction → Développement → Conclusion</code></pre><h3>Structure de l\'Introduction</h3><pre><code>ACCROCHE  : Fait d\'actualité, citation, paradoxe, statistique
DÉFINITIONS : Définir les termes clés du sujet
CONTEXTE  : Situer le sujet dans son contexte historique/géographique
PROBLÉMATIQUE : "Dans quelle mesure... ?" / "Comment expliquer que... ?"
ANNONCE DU PLAN : "Nous verrons dans un premier temps... puis..."</code></pre>',
'texte', NULL, 1, 35),

(@m2, 'L\'Argumentation : Construire un Raisonnement Solide',
'<h2>Convaincre par la Logique et les Preuves</h2><h3>Structure d\'un Argument</h3><pre><code>THÈSE      : Affirmation claire et directe
ARGUMENT   : Raison qui soutient la thèse
ILLUSTRATION: Exemple concret, statistique, citation
COMMENTAIRE: Interprétation du lien exemple → thèse

Exemple :
THÈSE      : "L\'éducation numérique est un levier de développement en Afrique."
ARGUMENT   : "Elle permet de combler les lacunes d\'infrastructures physiques."
ILLUSTRATION: "Au Sénégal, la plateforme SeneLearn a permis à 50 000 étudiants
              en zone rurale d\'accéder à des formations de qualité (2023)."
COMMENTAIRE : "Cet exemple illustre comment la technologie peut démocratiser
               l\'accès au savoir là où les universités physiques sont absentes."</code></pre><h3>Connecteurs Logiques Indispensables</h3><pre><code>ADDITION     : de plus, en outre, par ailleurs, qui plus est
OPPOSITION   : cependant, néanmoins, or, en revanche, toutefois
CAUSE        : en effet, car, puisque, étant donné que
CONSÉQUENCE  : donc, ainsi, par conséquent, de ce fait, c\'est pourquoi
CONCESSION   : certes, il est vrai que, sans doute... mais
ILLUSTRATION : c\'est ainsi que, à titre d\'exemple, tel est le cas de</code></pre>',
'texte', NULL, 2, 30),

(@m2, 'Analyser un Texte et Construire une Synthèse',
'<h2>La Synthèse de Documents : Méthodologie</h2><p>La synthèse est un exercice fréquent en licence et master. Elle consiste à confronter plusieurs documents sur un thème commun.</p><h3>Méthode en 5 Étapes</h3><pre><code>1. LIRE ET COMPRENDRE chaque document
   → Identifier thèse, arguments, exemples de chaque auteur
   → Repérer les points de convergence et divergence

2. ÉLABORER UNE PROBLÉMATIQUE COMMUNE
   → La problématique doit englober tous les documents
   → Pas un résumé successif mais une mise en perspective

3. CONSTRUIRE UN PLAN THÉMATIQUE
   → Les parties organisent les idées, pas les documents
   → Chaque paragraphe confronte plusieurs documents

4. RÉDIGER EN CITANT LES SOURCES
   → "Selon Document A..." / "Tandis que Document B soutient..."
   → "Convergence : les deux auteurs s\'accordent sur..."
   → "Divergence : alors que X avance X1, Y propose Y1..."

5. NE PAS DONNER SON AVIS
   → La synthèse est neutre — présenter, pas juger</code></pre><h3>Formules pour Mettre en Relation les Documents</h3><pre><code>CONVERGENCE : "À l\'instar de..., ...... confirme que..."
DIVERGENCE  : "Contrairement à la position de..., ... défend l\'idée que..."
COMPLÉMENT  : "Si ... insiste sur l\'aspect X, ... enrichit l\'analyse en abordant Y"</code></pre>',
'texte', NULL, 3, 30),

(@m3, 'Rédaction d\'un Mémoire de Recherche',
'<h2>Mener et Rédiger un Mémoire Universitaire</h2><p>Le mémoire est la synthèse d\'un travail de recherche de 3 à 12 mois. Il exige rigueur méthodologique et clarté rédactionnelle.</p><h3>Structure Standard d\'un Mémoire</h3><pre><code>PAGES PRÉLIMINAIRES :
  Page de titre → Dédicaces → Remerciements → Sommaire
  Résumé (150-250 mots) + Abstract (en anglais) → Liste des abréviations

INTRODUCTION GÉNÉRALE :
  Contexte et justification → Problématique → Hypothèses
  Objectifs → Méthodologie → Plan de l\'étude

PARTIE I : CADRE THÉORIQUE ET CONCEPTUEL
  Chapitre 1 : Revue de littérature
  Chapitre 2 : Cadre conceptuel

PARTIE II : CADRE MÉTHODOLOGIQUE
  Chapitre 3 : Méthodes de collecte de données
  Chapitre 4 : Présentation du terrain

PARTIE III : RÉSULTATS ET DISCUSSION
  Chapitre 5 : Présentation des résultats
  Chapitre 6 : Discussion et interprétation

CONCLUSION GÉNÉRALE :
  Rappel de la problématique → Synthèse des résultats
  Confirmation/infirmation des hypothèses → Recommandations → Limites → Perspectives

BIBLIOGRAPHIE + ANNEXES + TABLE DES MATIÈRES</code></pre>',
'texte', NULL, 1, 40),

(@m3, 'Rédiger des Rapports Professionnels',
'<h2>Le Rapport Professionnel : Communiquer avec Autorité</h2><p>Le rapport est l\'outil de communication écrite principal dans les organisations. Il doit être clair, structuré et orienté vers la décision.</p><h3>Types de Rapports</h3><ul><li><strong>Rapport d\'activité</strong> : Bilan des actions menées sur une période</li><li><strong>Rapport d\'enquête/étude</strong> : Résultats d\'une investigation</li><li><strong>Rapport de mission</strong> : Compte-rendu d\'une mission de terrain</li><li><strong>Note de synthèse</strong> : Résumé d\'un dossier complexe pour décideur</li></ul><h3>Structure d\'un Rapport Professionnel</h3><pre><code>PAGE DE GARDE : Titre, auteur, destinataire, date
RÉSUMÉ EXÉCUTIF (1 page max) : Pour le décideur pressé
INTRODUCTION : Contexte, objectifs, méthodologie
DÉVELOPPEMENT : Constats, analyses, résultats
CONCLUSION : Réponse à la question initiale
RECOMMANDATIONS : Actions concrètes numérotées
ANNEXES : Documents de support</code></pre><h3>Le Résumé Exécutif Efficace</h3><pre><code>Paragraphe 1 : Contexte (2-3 phrases)
Paragraphe 2 : Principaux constats (3-5 bullets)
Paragraphe 3 : Recommandations prioritaires (2-3 bullets)
→ Le décideur doit comprendre l\'essentiel en 2 minutes</code></pre>',
'texte', NULL, 2, 30),

(@m3, 'Rédaction Scientifique : Articles et Publications',
'<h2>Publier en Sciences : Format IMRaD et Normes</h2><p>La rédaction scientifique suit des conventions strictes pour garantir la reproductibilité et la clarté de la recherche.</p><h3>Structure IMRaD</h3><pre><code>INTRODUCTION :
  → Contexte du problème
  → Revue de la littérature pertinente
  → Lacune dans la connaissance actuelle ("gap")
  → Objectif de l\'étude et hypothèse

METHODS (Matériels et Méthodes) :
  → Population et échantillon
  → Instruments de mesure (questionnaire validé, protocole)
  → Procédure de collecte
  → Méthodes d\'analyse statistique

RESULTS (Résultats) :
  → Données brutes présentées objectivement
  → Tableaux et figures numérotés
  → Statistiques descriptives puis analytiques (p-value, IC95%)

DISCUSSION :
  → Interprétation des résultats
  → Comparaison avec littérature existante
  → Explication des résultats inattendus
  → Limites méthodologiques
  → Perspectives de recherche</code></pre><h3>Soumettre un Article</h3><pre><code>Revues africaines reconnues (index AJOL, Scopus) :
→ African Journal of Medicine and Medical Sciences
→ Journal Africain du Cancer
→ Revue Africaine des Sciences Économiques et de Gestion
→ Revue CAMES (Burkina Faso) — accessible aux chercheurs UEMOA</code></pre>',
'texte', NULL, 3, 35);
