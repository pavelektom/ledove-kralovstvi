# Poznámky k projektu

**Autor:** Tom Pavelek
**Použitý AI model:** Claude Opus 5.6 (aplikace Claude)
**Počet promptů:** 3

## Záznam promptů

1. Zadání projektu (celé znění níže).
2. Upřesnění: Git repozitář si zakládám sám, AI mi říká jen příkazy.
3. Žádost o celý kód aplikace.

## Poznámka k ilustracím

Postavy jsou znázorněné vlastními pletenými vzory se symbolem, který k nim patří (např. ledový krystal nebo lucerna), ne podobiznami z filmu. Vzory kreslí `script.js` jako inline SVG.

## První prompt

```text
❄️ Ledové království – interaktivní průvodce filmem s AI
Výstup: Funkční a vizuálně dotažená jednostránková aplikace o filmu Ledové království (index.html, případně style.css a script.js) a krátký soubor POZNAMKY.md.

Cílem je vytvořit pomocí libovolného AI nástroje co nejhezčí a plně funkční web podle jednotného funkčního zadání. Aplikace je interaktivním průvodcem světem filmu Ledové království (Disney, 2013) – představí jeho postavy, děj a vztahy mezi hrdiny a otestuje návštěvníka v kvízu. Vzhled stránky je zcela na vás – důležité je, aby výsledná aplikace běžela lokálně přímo z disku, byla celá v češtině a splňovala všechny body níže. Fakta o filmu si pečlivě ověřujte, AI se v nich občas mýlí nebo si je vymýšlí.

Hotovo 0 z 11
 
Co má aplikace umět
Hlavička s názvem aplikace a živým odpočtem do premiéry třetího dílu Ledového království 24. 11. 2027 ve 0:00 (dny, hodiny, minuty, sekundy).
Galerie postav – alespoň šest postav z filmu (např. Elsa, Anna, Olaf, Kristoff, Sven a Hans) zobrazených jako karty se jménem, rolí v příběhu, krátkým popisem a vlastní ilustrací, včetně vyhledávání podle jména.
Správa vlastních postav s možností přidat i odebrat postavu (jméno, role, krátký popis) a průběžným ukládáním do prohlížeče (localStorage). Prázdné ani již existující jméno nesmí jít přidat.
Nastavení vztahů mezi postavami, tedy dvojic postav s typem vztahu (např. sestry, přátelé, protivníci), včetně možnosti vztah smazat a uložení do localStorage. Postava nesmí mít vztah sama k sobě, stejnou dvojici nelze uložit dvakrát a po odebrání postavy zmizí i její vztahy.
Detail postavy zobrazený po kliknutí na kartu na samostatné kartičce – popis, seznam jejích vztahů a tlačítko, které zkopíruje krátkou vizitku postavy do schránky a potvrdí to hláškou.
Sekce s dějem příběhu rozdělená alespoň do tří kapitol (každá s přehledným odstavcem textu), mezi kterými lze přepínat a je vždy vidět, která je právě otevřená.
Kvíz o filmu s alespoň pěti otázkami zobrazovanými po jedné, průběžným skóre, zvýrazněním správné odpovědi a závěrečným vyhodnocením s možností začít znovu.
Patička se jménem autora, rokem 2026, názvem použitého AI nástroje či modelu a přibližným počtem promptů.
Práce s AI a verzování v Gitu
Do souboru POZNAMKY.md zkopírujte svůj první prompt, uveďte použitý AI model a zapisujte si počet promptů.
Založte ve složce projektu Git repozitář (git init), vytvořte commit první funkční verze včetně POZNAMKY.md a označte jej tagem v1.
Např. git add ., git commit -m "První funkční verze" a git tag v1. Další úpravy už ukládejte do nových commitů, aby první verze zůstala zachovaná v historii.
Kontrola: stránka se otevře přímo z disku bez chyb v konzoli (F12), celá aplikace je v češtině (včetně lang="cs", odpočtu a hlášek), údaje o postavách, ději a odpovědi v kvízu odpovídají filmu (ověřte je mimo AI) a v Gitu máte čistý pracovní strom s commitnutou verzí označenou tagem v1 (ověřte přes git status a git tag).
Zakázané věci
Externí frameworky a knihovny z CDN (Tailwind, Bootstrap, React, jQuery, GSAP, Three.js apod.) – povoleno je pouze čisté HTML, CSS a vanilla JavaScript.
Externí obrázky a odkazy na fotobanky, oficiální plakáty, loga a obrázky postav z filmu (veškerou grafiku, ikony i ilustrace postav řešte přes CSS, inline SVG nebo emoji).
Kopírování textů z internetu (Wikipedie, stránky filmu apod.), textů písní a delších citátů z filmu – popisy postav a děj napište vlastními slovy.
Build nástroje (npm, SASS, Vite) a type="module" – projekt musí fungovat přímo přes file:// bez lokálního serveru.
Zvuk a automatické přehrávání hudby či písní z filmu.
Nefunkční tlačítka a dekorativní atrapy (každý ovládací prvek na stránce musí reálně pracovat).
Stahování hotových projektů z GitHubu, CodePenu a podobných zdrojů.
```