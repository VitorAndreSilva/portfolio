<script setup>
import { education, projectGroups, services, socials } from './data/portfolio'
import PortfolioIcon from './components/PortfolioIcon.vue'

const email = socials.find((social) => social.url.startsWith('mailto:'))

const asset = (path) => `${import.meta.env.BASE_URL}${path}`
const year = new Date().getFullYear()
</script>

<template>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="site-header wrap">
    <a class="wordmark" href="#inicio" aria-label="Vitor André — início">vitor<span>.</span></a>
    <nav aria-label="Navegação principal">
      <a href="#sobre">Sobre</a>
      <a href="#servicos">Serviços</a>
      <a href="#projetos">Projetos</a>
      <a href="#contato">Contato <span aria-hidden="true">↗</span></a>
    </nav>
  </header>

  <main id="conteudo">
    <section id="inicio" class="hero wrap" aria-labelledby="intro-title">
      <div class="hero-copy">
        <p class="eyebrow"><span class="tiny-line"></span> DESENVOLVIMENTO WEB</p>
        <h1 id="intro-title">Olá, eu sou<br />Vitor André<span class="coral">.</span></h1>
        <p class="hero-description">
          Desenvolvimento de soluções e aplicações WEB, conectando a tecnologia às necessidades e
          demandas reais da atualidade.
        </p>
        <div class="hero-actions">
          <a class="button" href="#projetos"
            >Conheça meus projetos <span aria-hidden="true">↘</span></a
          >
          <a class="text-link" :href="socials[0].url" target="_blank" rel="noopener noreferrer"
            >Meu GitHub <span aria-hidden="true">↗</span></a
          >
        </div>
      </div>
      <div class="portrait-area">
        <div class="portrait-ring">
          <img
            :src="asset('vitor.jpeg')"
            alt="Retrato de Vitor André"
            width="300"
            height="300"
            fetchpriority="high"
          />
        </div>
        <span class="portrait-note"
          ><span aria-hidden="true">&lt;/&gt;</span>Informática para Internet</span
        >
      </div>
    </section>

    <section id="sobre" class="about-band" aria-labelledby="about-title">
      <div class="wrap about-layout">
        <div class="about-heading">
          <p class="eyebrow">TRAJETÓRIA & TECNOLOGIA</p>
          <h2 id="about-title">Um pouco sobre mim<span class="coral">.</span></h2>
        </div>
        <div class="about-columns">
          <div class="about-copy">
            <p>
              Sou Vitor André, desenvolvedor Full Stack e formado em técnico em Informática para
              Internet pelo Instituto Federal Catarinense.
            </p>
            <p>
              Minha atuação está voltada ao desenvolvimento de aplicações web, com especial
              interesse em arquitetura de backend, construção de APIs REST, integração de sistemas e
              desenvolvimento de interfaces.
            </p>
          </div>
          <div class="about-copy">
            <p>
              Ao longo da minha formação, desenvolvi projetos individuais e colaborativos que me
              permitiram trabalhar com diferentes tecnologias, arquiteturas e desafios reais de
              desenvolvimento de software.
            </p>
            <p>
              Busco construir soluções que conciliem funcionalidade, qualidade técnica e uma boa
              experiência para o usuário.
            </p>
            <p>
              Cada demanda representa uma oportunidade de aprender, resolver problemas e construir
              experiências para a web.
            </p>
          </div>
        </div>
        <div class="skills" aria-label="Tecnologias deste portfólio">
          <span>Vue.js</span><span>JavaScript</span><span>HTML & CSS</span><span>Python</span
          ><span>Django</span>
        </div>
        <section class="education-card" aria-labelledby="education-title">
          <div class="education-icon"><PortfolioIcon name="education" /></div>
          <div>
            <p class="eyebrow" id="education-title">FORMAÇÃO</p>
            <h3>{{ education.degree }}</h3>
            <p class="education-institution">
              {{ education.institution }} · {{ education.campus }}
            </p>
          </div>
        </section>
      </div>
    </section>

    <section id="servicos" class="services wrap" aria-labelledby="services-title">
      <div class="section-heading">
        <div>
          <p class="eyebrow">COMO POSSO AJUDAR</p>
          <h2 id="services-title">Soluções para a sua ideia<span class="coral">.</span></h2>
        </div>
      </div>
      <div class="services-grid">
        <article v-for="service in services" :key="service.title" class="service-card">
          <PortfolioIcon :name="service.icon" />
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
        </article>
      </div>
    </section>

    <section id="projetos" class="projects wrap" aria-labelledby="projects-title">
      <div class="section-heading">
        <div>
          <p class="eyebrow">IDEIAS QUE GANHARAM FORMA</p>
          <h2 id="projects-title">Projetos selecionados<span class="coral">.</span></h2>
        </div>
      </div>
      <nav class="project-nav" aria-label="Categorias de projetos">
        <a href="#pessoais">Pessoais <span>02</span></a
        ><a href="#em-grupo">Em grupo <span>03</span></a>
      </nav>
      <section
        v-for="group in projectGroups"
        :id="group.id"
        :key="group.id"
        class="project-group"
        :aria-labelledby="`${group.id}-title`"
      >
        <div class="group-heading">
          <h3 :id="`${group.id}-title`">{{ group.title }}</h3>
          <p>{{ group.subtitle }}</p>
        </div>
        <article v-for="(project, index) in group.projects" :key="project.name" class="project">
          <a
            class="project-image"
            :href="project.url"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`Abrir ${project.name} em uma nova aba`"
            ><img
              :src="asset(`projetos/${project.image}`)"
              :alt="`Captura de tela do projeto ${project.name}`"
              loading="lazy"
              width="640"
              height="360"
            /><span class="image-arrow" aria-hidden="true">↗</span></a
          >
          <div class="project-copy">
            <div class="project-meta">
              <span class="project-type">{{
                group.id === 'pessoais' ? 'Pessoal' : 'Em grupo'
              }}</span
              ><span>{{ project.category }}</span>
            </div>
            <h4>
              <a :href="project.url" target="_blank" rel="noopener noreferrer">{{
                project.name
              }}</a>
            </h4>
            <p>{{ project.description }}</p>
            <a class="project-link" :href="project.url" target="_blank" rel="noopener noreferrer"
              >Explorar projeto <span aria-hidden="true">↗</span
              ><span class="sr-only">: {{ project.name }} (nova aba)</span></a
            >
          </div>
          <span class="project-number" aria-hidden="true">0{{ index + 1 }}</span>
        </article>
      </section>
    </section>

    <section id="contato" class="contact-band" aria-labelledby="contact-title">
      <div class="wrap contact-layout">
        <div>
          <p class="eyebrow">VAMOS CONVERSAR?</p>
          <h2 id="contact-title">
            Boas ideias começam<br />com uma conversa<span class="coral">.</span>
          </h2>
          <p>Para trocar experiências, falar sobre um projeto ou simplesmente dar um olá.</p>
        </div>
        <div class="contact-actions">
          <a class="button" :href="socials[3].url" target="_blank" rel="noopener noreferrer"
            ><PortfolioIcon name="wa" />Fale comigo <span aria-hidden="true">↗</span></a
          ><a class="email-link" :href="email.url"
            ><PortfolioIcon name="email" />{{ email.url.replace('mailto:', '') }}</a
          >
        </div>
      </div>
    </section>
  </main>

  <footer class="wrap footer">
    <a class="wordmark" href="#inicio">vitor<span>.</span></a>
    <p>© {{ year }} Vitor André. Feito com curiosidade e código.</p>
    <nav aria-label="Redes sociais">
      <a
        v-for="social in socials"
        :key="social.name"
        :href="social.url"
        :target="social.url.startsWith('mailto:') ? undefined : '_blank'"
        :rel="social.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
        :aria-label="
          social.url.startsWith('mailto:')
            ? 'Enviar e-mail para davitorandre@gmail.com'
            : `${social.name} (nova aba)`
        "
        :title="social.name"
        ><PortfolioIcon :name="social.label" /><span class="sr-only">{{ social.name }}</span></a
      >
    </nav>
  </footer>
</template>

<style>
:root {
  font-family: 'Trebuchet MS', Arial, sans-serif;
  color: #21243d;
  background: #fff;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  font-size: 16px;
  --coral: #d94d4d;
  --muted: #626b7c;
  --line: #e4e7ec;
}
* {
  box-sizing: border-box;
}
body {
  margin: 0;
}
html {
  scroll-behavior: smooth;
  scroll-padding-top: 30px;
}
a {
  color: inherit;
  text-decoration: none;
}
button,
a {
  -webkit-tap-highlight-color: transparent;
}
a:focus-visible {
  outline: 3px solid #d94d4d;
  outline-offset: 6px;
}
img {
  display: block;
  max-width: 100%;
}
h1,
h2,
h3,
h4,
p {
  margin: 0;
}
.wrap {
  width: min(1040px, calc(100% - 64px));
  margin-inline: auto;
}
.coral,
.wordmark span {
  color: var(--coral);
}
.site-header {
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.wordmark {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -1.5px;
}
.site-header nav {
  display: flex;
  gap: 34px;
  font-size: 14px;
  font-weight: 600;
}
.site-header nav a:hover,
.text-link:hover,
.footer nav a:hover {
  color: var(--coral);
}
.hero {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  align-items: center;
  gap: 60px;
  padding-block: 82px 94px;
}
.eyebrow {
  font-size: 11px;
  letter-spacing: 2px;
  font-weight: 700;
  display: flex;
  gap: 10px;
  align-items: center;
}
.tiny-line {
  height: 2px;
  width: 25px;
  background: var(--coral);
}
h1 {
  font-size: clamp(44px, 5.4vw, 64px);
  line-height: 1.14;
  letter-spacing: -2.8px;
  margin: 22px 0;
}
.hero-description {
  max-width: 440px;
  font-size: 17px;
  color: var(--muted);
  line-height: 1.8;
}
.hero-actions {
  display: flex;
  align-items: center;
  gap: 27px;
  margin-top: 30px;
}
.button {
  display: inline-flex;
  gap: 22px;
  justify-content: center;
  align-items: center;
  background: var(--coral);
  color: white;
  padding: 16px 21px;
  border-radius: 3px;
  font-weight: 700;
  font-size: 14px;
  transition:
    background 0.2s,
    transform 0.2s;
}
.button:hover {
  background: #be3c3c;
  transform: translateY(-2px);
}
.text-link {
  font-size: 13px;
  font-weight: 700;
}
.text-link span {
  margin-left: 8px;
}
.portrait-area {
  position: relative;
  justify-self: center;
  padding: 12px 12px 32px;
}
.portrait-ring {
  width: 290px;
  height: 290px;
  border-radius: 50%;
  background: #eaf5f7;
  box-shadow: -13px 13px 0 #eaf5f7;
}
.portrait-ring img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  object-position: 50% 33%;
}
.portrait-note {
  position: absolute;
  bottom: 12px;
  right: -9px;
  border: 1px solid var(--line);
  box-shadow: 0 5px 20px #21243d08;
  border-radius: 5px;
  padding: 13px 18px;
  background: white;
  font-size: 12px;
}
.portrait-note span {
  font-weight: 700;
  color: var(--coral);
  margin-right: 9px;
}
.about-band {
  background: #edf7fa;
  padding: 48px 0;
}
.about-layout {
  display: grid;
  gap: 26px;
}
h2 {
  font-size: 34px;
  line-height: 1.25;
  letter-spacing: -1px;
}
.about-layout h2 {
  margin-top: 15px;
}
.about-copy p {
  font-size: 14px;
  line-height: 1.85;
}
.about-copy p + p {
  margin-top: 10px;
}
.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 20px;
}
.skills span {
  background: #fff;
  border: 1px solid #dde9ee;
  padding: 7px 12px;
  border-radius: 3px;
  font-size: 11px;
  font-weight: 600;
}
.projects {
  padding-block: 78px 70px;
}
.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 20px;
}
.section-heading h2 {
  margin-top: 14px;
}
.project-nav {
  display: flex;
  gap: 25px;
  border-bottom: 1px solid var(--line);
  padding: 28px 0 18px;
  font-size: 13px;
  font-weight: 700;
}
.project-nav a:hover {
  color: var(--coral);
}
.project-nav span {
  font-size: 10px;
  color: var(--muted);
  margin-left: 6px;
}
.project-group {
  padding-top: 34px;
}
.group-heading {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  margin-bottom: 7px;
}
.group-heading h3 {
  font-size: 19px;
  letter-spacing: -0.4px;
}
.group-heading p {
  font-size: 12px;
  color: var(--muted);
}
.project {
  position: relative;
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 33px;
  padding: 28px 28px 28px 0;
  border-bottom: 1px solid var(--line);
  align-items: center;
}
.project-image {
  position: relative;
  background: #edf1f4;
  border: 1px solid #e3e7ed;
  border-radius: 6px;
  overflow: hidden;
  aspect-ratio: 1.78;
  display: flex;
  align-items: center;
}
.project-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s;
}
.project-image:hover img {
  transform: scale(1.025);
}
.image-arrow {
  position: absolute;
  bottom: 9px;
  right: 9px;
  background: white;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  box-shadow: 0 2px 10px #21243d20;
}
.project-meta {
  display: flex;
  gap: 12px;
  align-items: center;
  font-size: 11px;
  color: var(--muted);
}
.project-type {
  background: #212b4b;
  color: white;
  padding: 5px 10px;
  border-radius: 20px;
  font-weight: 700;
}
.project h4 {
  font-size: 25px;
  letter-spacing: -0.6px;
  margin: 12px 0;
}
.project h4 a:hover {
  color: var(--coral);
}
.project-copy > p {
  font-size: 13px;
  line-height: 1.8;
  color: var(--muted);
  max-width: 490px;
}
.project-link {
  display: inline-flex;
  gap: 15px;
  margin-top: 17px;
  font-size: 12px;
  color: var(--coral);
  font-weight: 700;
}
.project-link:hover {
  text-decoration: underline;
}
.project-number {
  position: absolute;
  right: 0;
  top: 31px;
  color: #8b93a1;
  font-size: 10px;
}
.contact-band {
  background: #f7f8fa;
  padding: 56px 0;
}
.contact-layout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
}
.contact-layout h2 {
  margin: 15px 0;
}
.contact-layout > div > p:last-child {
  font-size: 13px;
  line-height: 1.8;
  color: var(--muted);
  max-width: 420px;
}
.contact-layout .button {
  flex-shrink: 0;
}
.footer {
  padding-block: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
}
.footer p {
  font-size: 10px;
  color: var(--muted);
}
.footer nav {
  display: flex;
  gap: 12px;
}
.footer nav a {
  border: 1px solid var(--line);
  width: 31px;
  height: 31px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
}
.skip-link {
  position: fixed;
  left: 16px;
  top: -80px;
  z-index: 10;
  background: #21243d;
  color: white;
  padding: 14px;
}
.skip-link:focus {
  top: 12px;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (min-width: 1500px) {
  .hero {
    padding-block: 100px 110px;
  }
}
@media (max-width: 760px) {
  .wrap {
    width: calc(100% - 40px);
  }
  .site-header {
    height: 78px;
  }
  .site-header nav {
    gap: 14px;
    font-size: 12px;
  }
  .hero {
    grid-template-columns: 1fr;
    gap: 34px;
    padding-block: 35px 55px;
  }
  .portrait-area {
    grid-row: 1;
  }
  .portrait-ring {
    width: 210px;
    height: 210px;
  }
  .portrait-note {
    font-size: 10px;
    right: -15px;
    padding: 11px;
  }
  .hero-copy {
    text-align: center;
  }
  .hero-copy .eyebrow {
    justify-content: center;
  }
  h1 {
    font-size: 46px;
    letter-spacing: -2px;
  }
  .hero-description {
    margin-inline: auto;
    font-size: 15px;
  }
  .hero-actions {
    justify-content: center;
    flex-wrap: wrap;
    gap: 22px;
  }
  .about-layout {
    grid-template-columns: 1fr;
    gap: 23px;
  }
  .about-band {
    padding-block: 35px;
  }
  .about-layout h2 br {
    display: none;
  }
  h2 {
    font-size: 29px;
  }
  .projects {
    padding-block: 48px;
  }
  .section-heading {
    display: block;
  }
  .group-heading {
    display: block;
  }
  .group-heading p {
    margin-top: 9px;
  }
  .project {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 25px 0;
  }
  .project-image {
    width: 100%;
  }
  .project-copy {
    padding-right: 18px;
  }
  .project-number {
    top: auto;
    bottom: 29px;
  }
  .project h4 {
    font-size: 24px;
  }
  .contact-layout {
    display: block;
  }
  .contact-layout .button {
    margin-top: 25px;
  }
  .contact-band {
    padding-block: 38px;
  }
  .footer {
    flex-wrap: wrap;
    justify-content: center;
  }
  .footer p {
    order: 3;
    width: 100%;
    text-align: center;
  }
  .footer > .wordmark {
    margin-right: auto;
  }
}
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    transition: none !important;
  }
}

.about-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}
.about-layout .skills {
  margin-top: 0;
}
.about-heading h2 {
  margin-top: 12px;
}
.education-card {
  display: flex;
  gap: 18px;
  align-items: center;
  background: white;
  border: 1px solid #dde9ee;
  border-radius: 6px;
  padding: 24px;
}
.education-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #edf7fa;
  color: #21243d;
  flex-shrink: 0;
}
.education-card h3 {
  font-size: 18px;
  line-height: 1.5;
  margin: 8px 0 4px;
}
.education-institution {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.7;
}
.services {
  padding-block: 64px 0;
}
.services-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: 28px;
}
.service-card {
  padding: 25px 20px;
  border: 1px solid var(--line);
  border-radius: 6px;
}
.service-card > svg {
  color: var(--coral);
  width: 28px;
  height: 28px;
}
.service-card h3 {
  font-size: 17px;
  line-height: 1.4;
  margin: 18px 0 10px;
}
.service-card p {
  font-size: 13px;
  line-height: 1.8;
  color: var(--muted);
}
.contact-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
}
.email-link {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  overflow-wrap: anywhere;
}
.email-link:hover {
  color: var(--coral);
}
.footer nav a {
  width: 36px;
  height: 36px;
}
.footer nav svg {
  width: 18px;
  height: 18px;
}
@media (max-width: 900px) {
  .services-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 760px) {
  .about-columns {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .education-card {
    padding: 20px;
    align-items: flex-start;
  }
  .education-card h3 {
    font-size: 16px;
  }
  .services {
    padding-top: 40px;
  }
  .contact-actions {
    margin-top: 25px;
  }
  .contact-actions .button {
    margin-top: 0;
  }
  .footer {
    column-gap: 15px;
  }
  .footer nav {
    gap: 8px;
  }
}
@media (max-width: 420px) {
  .site-header {
    flex-wrap: wrap;
    height: auto;
    padding-block: 20px;
    gap: 18px;
  }
  .site-header nav {
    width: 100%;
    justify-content: space-between;
  }
  .services-grid {
    grid-template-columns: 1fr;
  }
  .footer > .wordmark {
    margin-right: 0;
  }
}
</style>
