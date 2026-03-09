# Saga Byggservice


## Fordeler med denne nettsiden
- Det er bedre å ha subdomener som sagabyggservice.no/en/om-oss (for engelsk). Det gjør det mye lettere for Google å rangere nettsiden deres høyt for folk som har Engelsk som språk i Google, og som søker f.eks. "carpenter in Drøbak".
- Alle bildene på nettstedet er optimalisert, så de er raske og lettvekta. Om dere laster opp noen bilder selv, blir de også optimalisert.
- Fysiske sider for "Om oss", Kontakt oss", og "Prosjekter". Det gjør at vi har mer "kjøtt på benet" slik at Google kan rangere oss høyere.
- Nettsiden er veldig optmalisert, og rammeverket er laget spesifikt for å lage slike nettsider som dette (high content, static).
- Her får dere et helt CMS, og tilgang til å legge til nye ting selv!


## Techniques implemented
- JSON-LD on FAQ component, so it has questions and answers
- /en/ domain for separate English pages, and not just in-page translation
- robots.txt, allowed except for /admin (our SveltiaCMS)
- Favicon (incl. Apple) with site.webmanifest
- 404 page
- OpenGraph title, description, and images for each page
- Footer with navigation, contact information, and operation locations for SEO purposes
- Using Astro's `<Image>` compoennt everywhere
- JSON-LD for "GeneralContractor", including contact information, address, and opening hours

## Things I have planned to look at:
- Privacy policy? I don't really store any information, only just localStorage with the form draft. The form uses resend to send the information as a mail to the carpenters. So I'm not really sure if I need it.
- Security header? A _headers with nosniff, and CSP? Idk what it means, but I have noted it.
- Maske sure to always use https://sagabyggservice.no and not www.sagabyggservice.no, so SEO ranking doesn't get split in half. But I have to redirect to the other? In Cloudflare Pages, I guess?
