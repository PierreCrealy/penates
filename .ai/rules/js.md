---
paths:
  - 'resources/js/**'
---

# Js

## Tailwind v4 : animer translate/rotate/scale, jamais transform
En Tailwind v4, `translate-x-*`, `rotate-*` et `scale-*` ecrivent les proprietes CSS autonomes `translate`, `rotate` et `scale` — PAS `transform`.

Consequence : `transition-[transform,...]` ne transitionne rien, la valeur claque instantanement. Le symptome est silencieux (aucune erreur, la valeur finale est correcte), il ne se voit qu'a l'oeil ou en lisant `getComputedStyle(el).transitionProperty`.

Toujours ecrire `transition-[translate,rotate,scale,opacity]` et `will-change-[translate,rotate,scale]`. Voir resources/js/components/paper-stack.tsx.

## Faces recto/verso : tout passe par lib/faces.ts
L'interface est une pile de deux feuilles (recto `/courses` clair sans sidebar, verso `/stocks` sombre avec sidebar). Le bouton flottant en bas a droite fait tourner la pile.

Pour ajouter/modifier une face : editer `resources/js/lib/faces.ts` (definition + `FACE_ORDER` + `FACE_BY_COMPONENT`). Le layout, la pile et le bouton s'y adaptent sans etre touches. Une page se rattache a une face par son NOM DE COMPOSANT Inertia, pas par une declaration dans la page.

La tonalite claire/sombre est portee par les faces via les classes `.light`/`.dark` sur un conteneur — jamais par `prefers-color-scheme`. Les couleurs vivent uniquement dans `resources/css/app.css` ; aucun hexa en dur dans un composant.

Chaque page doit declarer le layout persistant : `Page.layout = (page) => <AppLayout>{page}</AppLayout>`. Sans cela l'animation ne peut pas enjamber la visite Inertia.
