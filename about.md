---
layout: page
title: About me
permalink: /about.html
---

<figure class="about-portrait">
  <img src="{{ '/images/natu-speaking.jpg' | relative_url }}" alt="Natu Lauchande speaking at a podium with a microphone" width="320" height="380">
  <figcaption>On stage at a Python community event</figcaption>
</figure>

My name is Natu Lauchande I am currently a Techie focused on Data, Analytics, ML and Distributed systems. At heart, I enjoy coding with cool/motivated people rallying around a challenging effort that makes the world a better place.  "It always seems impossible until it is done" & "You may say I'm a dreamer, but I'm not the only one" are catchphrases that I aspire to live by in the endeavors that I take part in.

In the last ten years I have lived in five cities and two continents and worked ranged from top public cloud in the world, and startups in the Data space. 

I was previously CTO at Credrails.

Along the way had the opportunity to be granted a patent(co-inventor) in distributed systems while working at [Amazon - Patent LINK](https://patents.google.com/patent/US9674275B1/en) , publish in a top [academic journal](https://academic.oup.com/ije/article/42/5/1309/621438) and contribute to open-source software. I have recently also been very active as a speaker in ML/Tech conferences and meetups. I have recently written a book in the area of Machine Learning Engineering for an international bookseller.

Links: [Google Scholar](https://scholar.google.co.za/citations?user=VfFNjzkAAAAJ&hl=en) -  [Github](https://github.com/nlauchande/) -  [Linkedin](https://www.linkedin.com/in/natu-lauchande-0955714/) -  [Twitter](https://twitter.com/nlauchande) -  [DEV](https://dev.to/nlauchande) 


## Talks

<ul class="about-list">
{%- for t in site.data.talks %}
  <li>{% if t.date %}<time datetime="{{ t.date | date: '%Y-%m-%d' }}">{% if t.year_only %}{{ t.date | date: '%Y' }}{% else %}{{ t.date | date: '%Y-%m-%d' }}{% endif %}</time>{% else %}<span></span>{% endif %}<span>{{ t.event }}{% if t.title %} · {{ t.title }}{% endif %}{% if t.url %} · <a href="{{ t.url }}">{{ t.link_label }}</a>{% endif %}</span></li>
{%- endfor %}
</ul>


## Book
2021-[Machine Learning Engineering with MLFlow](https://www.amazon.com/gp/product/B096N14KXW/ref=dbs_a_def_rwt_hsch_vapi_taft_p1_i0)
![Cover of Machine Learning Engineering with MLflow]({{ '/images/book-mlflow.jpg' | relative_url }}){: width="260"}


## Articles/Blogs/Publication
* "A computer vision non-intrusive mechanism to collect images and give real-time insights about animal behaviors on coral reefs in Mozambican Waters" - Deeep Learning Indaba 2022 - [Best Poster Award] - Luis Pina et. Al

* [How to Become a Data Engineer: The AI Plumber?](https://medium.com/omdena/how-to-become-a-data-engineer-the-plumber-of-the-ai-world-dc23e5486220)

* [Review notes of ML PLatforms — Uber Michelangelo](https://medium.com/@nlauchande/review-notes-of-ml-platforms-uber-michelangelo-e133eb6031da)

* [Building a Machine Learning Text Classifier Backend for a PTSD Assessment Chatbot](https://medium.com/omdena/building-a-machine-learning-text-classifier-backend-for-a-ptsd-assessment-chatbot-b7ba0a3da1cf)

* [Neural Transfer Learning in NLP for Post-Traumatic-Stress-Disorder Assessment](https://medium.com/omdena/neural-transfer-learning-in-nlp-for-post-traumatic-stress-disorder-assessment-c173412a2394)

* [Rust : coding up a simple concatenate files tool and first impressions](https://medium.com/@nlauchande/rust-coding-up-a-simple-concatenate-files-tool-and-first-impressions-a8cbe680e887)


## Podcasts/Interviews/Profiles

* [Profile in a Digital News Outlet ] : https://kabum.digital/conheca-o-percurso-de-natu-lauchande-na-amazon/

* [Kutiva - Developers Abroad - PT](https://www.youtube.com/watch?v=1LJq7zCnmdI&t=0s)

* [Moz Diaspora - PT ](https://anchor.fm/gerusio/episodes/Natu-Lauchande---Do-Centro-de-Investigacao-em-Saude-da-Manhica-para-a-Amazon-em-Cape-Town-eo9mdm)


If you like my website, you can follow me on twitter [@nlauchande](https://twitter.com/nlauchande).
