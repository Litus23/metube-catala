# MeTube en català

Adaptació al català de [MeTube](https://github.com/alexta69/metube), la interfície web de codi obert per gestionar descàrregues amb yt-dlp. Una aportació per facilitar l'ús de programari lliure en la nostra llengua.

Aquesta és una versió comunitària no oficial, basada en MeTube **2026.12.17** (commit `4ac327c`). Conserva el motor i els protocols originals: els canvis són a la interfície i a les seves proves.

## Què s'ha traduït?

- Pantalla principal, opcions de descàrrega, ajuda i missatges de la interfície.
- Llistes de descàrregues, subscripcions, formats i selecció d'idiomes.
- Accessibilitat i metadades de l'aplicació.

Alguns errors del motor yt-dlp o de serveis externs poden continuar apareixent en l'idioma original.

## Instal·lació amb Docker

Descarrega el codi font d'aquesta branca i construeix la imatge des de la carpeta del projecte (requereix Docker i Git):

```bash
git clone --branch catala https://github.com/Litus23/metube-catala.git
cd metube-catala
docker build --build-arg VERSION=2026.12.17-ca -t metube-catala:2026.12.17 .
docker run -d --name metube-catala --restart unless-stopped \
  -p 127.0.0.1:8081:8081 -v metube-catala-downloads:/downloads \
  metube-catala:2026.12.17
```

Obre http://localhost:8081 al mateix equip. Si el servidor és un NAS, configura l'accés remot amb autenticació i HTTPS abans d'exposar el servei; no publiquis directament el port a Internet. Descarrega només contingut que tinguis permís per descarregar.

## Desenvolupament i contribucions

La traducció s'ha verificat amb 158 proves unitàries de la interfície i proves de navegador en escriptori i mòbil. Les instruccions de configuració i documentació originals són a [README.original.md](README.original.md) i a la [wiki de MeTube](https://github.com/alexta69/metube/wiki).

Si trobes una traducció millorable, pots proposar-ne una correcció. Gràcies per ajudar a fer créixer el programari en català!

## Crèdits i llicència

MeTube original i la seva comunitat de contribuïdors: [alexta69/metube](https://github.com/alexta69/metube).
Aquesta adaptació manté la llicència original [GNU AGPL-3.0](LICENSE).
