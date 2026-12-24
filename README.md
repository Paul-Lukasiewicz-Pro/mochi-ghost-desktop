<div align="center">

<img src="docs/images/icone.png" width="112" alt="Mochi, un petit fantôme qui fait un clin d'œil" />

# Mochi Ghost pour ordinateur

**Dicte dans n'importe quelle application. Ta voix est transcrite sur ton ordinateur, puis Mistral met le texte en forme.**

[Télécharger pour Windows ou Mac](https://github.com/Paul-Lukasiewicz-Pro/mochi-ghost-desktop/releases/latest) · [Configurer Mistral](#configurer-mistral) · [Confidentialité](#confidentialité)

</div>

![L'écran Mise en forme : clé API Mistral et prompt système](docs/images/mise-en-forme.png)

Mochi Ghost est un fork de [Handy](https://github.com/cjpais/Handy), l'application libre de dictée vocale de CJ Pais. Il y ajoute une mise en forme automatique de **chaque** transcription et l'univers graphique de [Mochi Ghost pour Android](https://github.com/Paul-Lukasiewicz-Pro/mochi-ghost).

## Comment ça marche

1. Appuie sur le raccourci et parle.
2. Un modèle **local** (Parakeet, Whisper…) transcrit l'audio.
3. Le texte est envoyé à **Mistral**, qui applique ton prompt système.
4. Le résultat est collé là où se trouve ton curseur.

> « euh salut tu peux me dire c'est quoi la la capitale de l'Australie »
>
> devient : « Salut, tu peux me dire c'est quoi la capitale de l'Australie ? »

Si Mistral ne répond pas, ou si aucune clé n'est enregistrée, la transcription brute est collée et un avertissement s'affiche. Tu ne perds jamais ta dictée.

## Ce que ce fork change

|                           | Handy                                  | Mochi Ghost                                                    |
| ------------------------- | -------------------------------------- | -------------------------------------------------------------- |
| Transcription             | Locale                                 | Locale, avec les mêmes modèles                                 |
| Mise en forme par IA      | Option expérimentale, raccourci séparé | Sur chaque transcription, y compris les fichiers               |
| Fournisseur               | Plusieurs au choix                     | Mistral                                                        |
| Modèle de mise en forme   | À choisir                              | Fixé : `mistral-small-2603`                                    |
| Prompt                    | Plusieurs prompts à gérer              | Un prompt système modifiable, avec retour au prompt par défaut |
| Mises à jour automatiques | Oui                                    | Non                                                            |

Les deux applications peuvent être installées côte à côte. Donne-leur alors des raccourcis différents : ils sont identiques par défaut.

## Installer sur Windows

Il faut un PC 64 bits Intel ou AMD.

1. Ouvre la [dernière version](https://github.com/Paul-Lukasiewicz-Pro/mochi-ghost-desktop/releases/latest) et télécharge le fichier qui se termine par `-setup.exe`.
2. Lance-le. L'installateur n'est pas signé : si SmartScreen s'affiche, vérifie que le fichier vient de ce dépôt, puis choisis **Informations complémentaires > Exécuter quand même**.
3. Suis l'accueil : langues, micro et téléchargement d'un modèle de transcription.
4. [Ajoute ta clé Mistral](#configurer-mistral).

Le raccourci par défaut est `Ctrl + Espace`. Il se change dans **Général**.

## Installer sur Mac

1. Ouvre la [dernière version](https://github.com/Paul-Lukasiewicz-Pro/mochi-ghost-desktop/releases/latest) et télécharge le `.dmg` adapté à ton Mac : `aarch64` pour une puce Apple (M1 et suivantes), `x64` pour un processeur Intel. Pour savoir lequel choisir : menu Pomme > **À propos de ce Mac**.
2. Ouvre le `.dmg` et glisse Mochi Ghost dans **Applications**.
3. Ouvre l'application. Elle n'est pas validée par Apple, donc macOS la bloque la première fois. Vérifie que le fichier vient de ce dépôt, puis va dans **Réglages Système > Confidentialité et sécurité** et clique sur **Ouvrir quand même**.
4. Autorise le micro et l'accessibilité, nécessaire pour coller le texte à ta place, puis suis l'accueil.
5. [Ajoute ta clé Mistral](#configurer-mistral).

Le raccourci par défaut est `Option + Espace`. Après une mise à jour, macOS peut redemander ces autorisations.

Sur Linux, il faut [compiler l'application](#compiler).

## Configurer Mistral

### La clé API

1. Crée une clé sur [console.mistral.ai](https://console.mistral.ai/api-keys).
2. Dans Mochi Ghost, ouvre **Mise en forme** et colle la clé.
3. Clique sur **Enregistrer**. L'application vérifie aussitôt que Mistral l'accepte.

Tu peux la remplacer ou la supprimer au même endroit. L'usage de l'API est facturé par Mistral selon ton offre.

### Le prompt système

Le prompt par défaut corrige la ponctuation, l'orthographe et les accords, retire les hésitations, et garde tes mots, ton ton et ta langue. Il comprend aussi les consignes dictées, comme « mets ça en liste » ou « fais un message formel à Julie ».

Modifie-le dans **Mise en forme**, puis enregistre. **Rétablir le prompt par défaut** annule tes changements.

Si tu écris ton propre prompt, retiens que la transcription arrive entre deux balises :

```text
<dictee>
le texte transcrit
</dictee>
```

Précise que la réponse doit contenir uniquement le texte final, car elle est collée telle quelle.

## Modèles de transcription

Tout se passe dans **Modèles** : tu peux y télécharger, changer ou supprimer un modèle. Ils fonctionnent sans connexion une fois téléchargés, avec accélération graphique quand elle est disponible.

## Confidentialité

- **L'audio** est traité sur ton ordinateur et n'est jamais envoyé.
- **Le texte de chaque transcription** est envoyé à l'API Mistral dès qu'une clé est enregistrée. Évite de dicter ce que tu ne veux pas lui transmettre, ou supprime la clé pour rester entièrement en local.
- **La clé API** est enregistrée en clair dans le fichier de réglages de l'application, sur ton ordinateur.
- **L'historique** et les enregistrements restent sur ton ordinateur. Leur durée de conservation se règle dans **Avancé**.

## Dépannage

| Problème                                                       | À vérifier                                                                                              |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| « Collé sans post-traitement »                                 | La clé dans **Mise en forme**, ta connexion et ton quota Mistral                                        |
| « Clé refusée par Mistral »                                    | La clé a été copiée en entier et n'a pas été révoquée                                                   |
| Le raccourci ne répond pas                                     | Une autre application, comme Handy, utilise peut-être le même                                           |
| Rien ne se colle dans une application lancée en administrateur | Windows l'interdit : lance aussi Mochi Ghost en administrateur, ou copie le texte depuis **Historique** |

## Compiler

Il faut [Rust](https://rustup.rs/), [Bun](https://bun.sh/) et les outils propres à ton système, décrits dans [BUILD.md](BUILD.md).

```bash
git clone https://github.com/Paul-Lukasiewicz-Pro/mochi-ghost-desktop.git
cd mochi-ghost-desktop
bun install
bun run tauri dev     # développement
bun run tauri build   # installateur
```

Sur macOS, si CMake échoue, ajoute `CMAKE_POLICY_VERSION_MINIMUM=3.5` devant la commande.

Vérifications avant de proposer un changement :

```bash
bun run lint
bun run format:check
bun run check:translations
cd src-tauri && cargo test
```

| Élément             | Fichier                                          |
| ------------------- | ------------------------------------------------ |
| Prompt par défaut   | `src-tauri/src/default_system_prompt.txt`        |
| Modèle Mistral      | `MISTRAL_MODEL` dans `src-tauri/src/settings.rs` |
| Écran Mise en forme | `src/components/settings/post-processing/`       |
| Couleurs            | `src/styles/theme.css`                           |
| Icônes              | `scripts/generate-icons.swift`                   |

Les installateurs Windows et Mac sont produits par le workflow GitHub Actions **Release**, qui prépare une version en brouillon.

## Crédits et licence

Mochi Ghost repose sur le travail de [CJ Pais](https://github.com/cjpais) et des contributeurs de [Handy](https://github.com/cjpais/Handy). Pour soutenir le projet d'origine, tu peux [faire un don à Handy](https://handy.computer/donate). Ce fork est indépendant et n'est affilié ni à Handy ni à Mistral AI.

Code sous [licence MIT](LICENSE), comme Handy.
