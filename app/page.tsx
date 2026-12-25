import { allColumns } from "../lib/columns";
import BlogPosts from "./blog-posts";
import FAQ from "./faq";
import faq from "../data/faq.json";

const DIGITAL_LIBRARY_URL = "https://01030243529g.github.io/";
const DIGITAL_LIBRARY_LABEL = "📚 디지털 서재 · 도서 퀴즈";

const navigation = [
  ["소개", "#about"],
  ["강의분야", "#programs"],
  ["주요경력", "#career"],
  ["저서", "#books"],
  ["교육 칼럼", "#columns"],
  ["콘텐츠 체험", "#portfolio"],
  ["문의", "#contact"],
];

const programs = [
  {
    no: "01",
    title: "ChatGPT 300% 활용하기",
    text: "질문하는 법부터 글쓰기, 기획, 자료 정리까지 일상과 업무에 바로 쓰는 ChatGPT 실습",
    tags: ["생성형 AI 입문", "프롬프트", "업무 활용"],
  },
  {
    no: "02",
    title: "AI 콘텐츠 제작과 업무효율화",
    text: "반복 문서, 카드뉴스, 웹포스터와 발표 자료를 AI로 빠르고 완성도 있게 만드는 과정",
    tags: ["Canva", "Gamma", "NotebookLM"],
  },
  {
    no: "03",
    title: "AI 이미지·영상 만들기",
    text: "이미지 생성부터 스마트폰 촬영, CapCut 편집까지 나만의 이야기를 영상으로 완성하는 실습",
    tags: ["이미지 생성", "CapCut", "숏폼 영상"],
  },
  {
    no: "04",
    title: "AI와 함께 작가 되기",
    text: "생각을 글로 꺼내고 이미지와 디자인을 더해 나만의 시화집과 전자책을 완성하는 과정",
    tags: ["글쓰기", "시화집", "전자책"],
  },
];

const playgroundGames = [
  {
    title: "3초만 버텨!",
    category: "인지훈련 게임",
    description: "블록을 쌓아 3초 동안 무너지지 않게 버티며 구성력과 주의집중을 훈련합니다.",
    skills: "구성력 · 주의집중 · 시공간 지각",
    href: "/games/hold-3-seconds/",
    image: "/games/hold-3-seconds/hero_bg.jpg",
  },
  {
    title: "삼국지 영웅 카드 맞추기",
    category: "카드 · 기억력 게임",
    description: "여덟 영웅의 카드 맞추기와 이야기 캠페인을 즐기는 삼국지 테마 게임입니다.",
    skills: "기억력 · 관찰력 · 이야기 탐색",
    href: "/games/three-kingdoms-match/",
    image: "/games/three-kingdoms-match/liubei.jpg",
  },
  {
    title: "삼국지 적벽 화공 슈팅",
    category: "역사 테마 슈팅",
    description: "208년 장강의 밤과 적벽 화공을 소재로 구성한 세로형 슈팅 게임입니다.",
    skills: "순발력 · 집중력 · 손눈 협응",
    href: "/games/redcliff-fire-shooter/",
    image: "/games/redcliff-fire-shooter/bg_river.jpg",
  },
  {
    title: "은하수 공군 슈팅",
    category: "우주 테마 슈팅",
    description: "별빛 항로를 지나 외계 모선에 도전하는 세로형 우주 슈팅 게임입니다.",
    skills: "순발력 · 집중력 · 도전",
    href: "/games/galaxy-airforce-shooter/",
    image: "/games/galaxy-airforce-shooter/bg_space.jpg",
  },
];

const career = [
  ["2026", "소통교육원", "AI 활용 초·중급 과정"],
  ["2026", "군포시가족지원센터", "디지털 앨범 만들기"],
  ["2026", "한국AI콘텐츠연구소 주관 300명 온라인 특강", "AI와 함께 만드는 나만의 시화집"],
  ["2026", "한국AI콘텐츠연구소 AI교육 강사 대상 온라인 특강", "AI와 함께 만드는 나만의 시화집"],
  ["2026", "미용인·소상공인 대상", "AI 활용 이미지 생성과 영상 편집"],
  ["2026", "원주 한지 문화센터 & 그림책 센터", "AI 활용 홍보 실무 교육"],
  ["현재", "서울 금천구 ICT 활용 인지훈련", "시니어 눈높이에 맞춘 참여형 교육"],
  ["현재", "부천시 오정구 정신복지과 출강", "중장년 대상 힐링·인지 프로그램"],
  ["다수", "공공·복지·교육기관 AI 교육", "AI 기초부터 콘텐츠 결과물 완성까지"],
];

const books = [
  {
    no: "01",
    title: <>피클AI로 심플하게!<br />스마트하게! 스무스하게<br />살아가기</>,
    titleText: "피클AI로 심플하게! 스마트하게! 스무스하게 살아가기",
    desc: "프롬프트를 몰라도 말 한마디로 일을 맡기는 실행형 AI 비서 활용서",
    image: "https://file.bookk.co.kr/books/20261127/6b08e57f2ca102ab917c9d86/thumbnails/1795781223107.jpg",
    paperUrl: "https://www.yes24.com/Product/Search?domain=ALL&query=%ED%94%BC%ED%81%B4AI%EB%A1%9C%20%EC%8B%AC%ED%94%8C%ED%95%98%EA%B2%8C%21%20%EC%8A%A4%EB%A7%88%ED%8A%B8%ED%95%98%EA%B2%8C%21%20%EC%8A%A4%EB%AC%B4%EC%8A%A4%ED%95%98%EA%B2%8C%20%EC%82%B4%EC%95%84%EA%B0%80%EA%B8%B0",
    ebookUrl: "https://www.yes24.com/product/goods/203774054",
    badge: "신간 · 종이책 · 전자책",
  },
  {
    no: "02",
    title: <>권오진의<br />경영스토리</>,
    titleText: "권오진의 경영스토리",
    desc: "43년 현장 경험을 하루 1분 만화와 실천 포인트로 풀어낸 공동저서",
    image: "https://file.bookk.co.kr/books/20261203/6b0f4d9a4829e32622791b8d/thumbnails/1796277581020.jpg",
    paperUrl: "https://www.yes24.com/product/goods/203744755",
    ebookUrl: "https://www.yes24.com/product/goods/203204115",
    badge: "신간 · 종이책 · 전자책",
  },
  {
    no: "03",
    title: <>AI 자동화<br />맡기고, 확인하고,<br />승인한다.</>,
    titleText: "AI 자동화 맡기고, 확인하고, 승인한다.",
    desc: "여섯 현장 강사가 직접 연구한 AI 에이전트 업무 자동화 실전서",
    image: "https://file.bookk.co.kr/books/20261204/6b11341a3e0da33c9988a971/thumbnails/1796371131388.jpg",
    paperUrl: "https://www.yes24.com/Product/Search?domain=ALL&query=AI%20%EC%9E%90%EB%8F%99%ED%99%94%20%EB%A7%A1%EA%B8%B0%EA%B3%A0%2C%20%ED%99%95%EC%9D%B8%ED%95%98%EA%B3%A0%2C%20%EC%8A%B9%EC%9D%B8%ED%95%9C%EB%8B%A4.",
    ebookUrl: "https://www.yes24.com/product/goods/203205467",
    badge: "신간 · 종이책 · 전자책",
  },
  {
    no: "04",
    title: <>와니의<br />상상주머니</>,
    titleText: "와니의 상상주머니",
    desc: "호기심 많은 와니와 동물 친구들의 유쾌하고 따뜻한 창작동화",
    image: "/book-wanini.webp",
    paperUrl: "https://www.yes24.com/product/goods/196822573",
    ebookUrl: "https://www.yes24.com/product/goods/196575639",
    badge: "전자책 · 종이책 출간",
  },
  {
    no: "05",
    title: <>시작, 그 떨리는<br />설레임에 대하여</>,
    titleText: "시작, 그 떨리는 설레임에 대하여",
    desc: "새로운 시작을 응원하는 시화집",
    image: "/book-04.webp",
    paperUrl: "https://www.yes24.com/product/goods/193406846",
    ebookUrl: "https://www.yes24.com/product/goods/193181467",
  },
  {
    no: "06",
    title: <>기억속으로</>,
    titleText: "기억속으로",
    desc: "치매 어르신과 가족을 위한 시화집",
    image: "/book-05.webp",
    paperUrl: "https://www.yes24.com/product/goods/191021004",
    ebookUrl: "https://www.yes24.com/product/goods/191480588",
  },
  {
    no: "07",
    title: <>엄마만<br />미필이야!</>,
    titleText: "엄마만 미필이야!",
    desc: "엄마의 시선으로 담아낸 특별한 기록",
    image: "/book-03.webp",
    paperUrl: "https://www.yes24.com/product/goods/177864050",
    ebookUrl: "https://www.yes24.com/product/goods/177253699",
  },
  {
    no: "08",
    title: <>얘랑<br />살아봤더니…</>,
    titleText: "얘랑 살아봤더니…",
    desc: "삶에서 길어 올린 진솔한 이야기",
    image: "/book-02.webp",
    paperUrl: "https://www.yes24.com/product/goods/177864307",
    ebookUrl: "https://www.yes24.com/product/goods/172794746",
  },
  {
    no: "09",
    title: <>애쓴 마음으로<br />충분해</>,
    titleText: "애쓴 마음으로 충분해",
    desc: "마음을 다독이는 따뜻한 기록",
    image: "/book-01.webp",
    paperUrl: "https://www.yes24.com/product/goods/173934714",
    ebookUrl: "https://www.yes24.com/product/goods/172794745",
  },
];

const qualifications = [
  "생성형 AI교육 전문가", "AI콘텐츠강사", "2025 인지훈련지도사", "인성지도사 1급", "코딩지도사 1급",
  "SNS마케팅 전문가 1급", "캡컷 버디크리에이터", "금천구 중장년 퍼실리테이터", "서울형 디지털튜터 양성과정 수료",
];

const identity = {
  name: "김주연",
  description: "한국AI콘텐츠연구소(한콘연) 1기 전임강사, AI 교육 강사·작가. 원고 9권을 종이책과 전자책 총 18권으로 출간했습니다.",
  credentials: ["2025 인지훈련지도사", "캡컷 버디크리에이터", "서울형 디지털튜터 과정 수료"],
  award: "2026 한국AI콘텐츠연구소(한콘연) 크리스마스 AI 영상 공모전 최우수상",
};
const site = "https://kim-juyeon-ai-site.vercel.app";
const personId = site + "/#person";
function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": personId, name: identity.name, url: site, image: site + "/kim-juyeon-portrait.webp", jobTitle: ["AI 교육 강사", "작가", "인지훈련강사"], description: identity.description, affiliation: {"@type":"Organization", name:"한국AI콘텐츠연구소"}, hasCredential: identity.credentials.map(name => ({"@type":"EducationalOccupationalCredential", name})), award: identity.award, sameAs:["https://blog.naver.com/aibuddy3529","https://litt.ly/juyeonk65",DIGITAL_LIBRARY_URL], knowsAbout:["생성형 AI","디지털 교육","인지훈련","AI 콘텐츠 제작","전자책 출판"] },
      ...books.map(book => ({ "@type":"Book", "@id":site + "/#book-" + book.no, name:book.titleText, description:book.desc, author:{"@id":personId}, image:book.image.startsWith("/") ? site + book.image : book.image, url:site + "/#books", workExample:[{"@type":"Book",name:book.titleText,bookFormat:"https://schema.org/Paperback",url:book.paperUrl},{"@type":"Book",name:book.titleText,bookFormat:"https://schema.org/EBook",url:book.ebookUrl}] })),
      ...programs.map(program => ({"@type":"Course", "@id":site + "/#course-" + program.no, name:program.title, description:program.text, provider:{"@id":personId}, url:site + "/#programs", inLanguage:"ko"})),
      ...["AI 활용 교육","디지털 튜터","인지훈련·시니어 AI 교육"].map((name,i) => ({"@type":"Service","@id":site + "/#service-" + i,name,provider:{"@id":personId},url:site + "/#contact",areaServed:{"@type":"Country",name:"대한민국"}})),
      {"@type":"FAQPage","@id":site + "/#faq",mainEntity:faq.map(item => ({"@type":"Question",name:item.q,acceptedAnswer:{"@type":"Answer",text:item.a + " " + item.links.map(([label,href]) => label + ": " + (href.startsWith("/") ? site + href : href)).join(" · ")}}))}
    ]
  };
}

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }} />
      <header className="site-header" aria-label="주요 메뉴">
        <a className="brand" href="#top" aria-label="AI강사 김주연 홈">
          <strong>김주연</strong>
          <span>AI EDUCATOR &amp; AUTHOR</span>
        </a>
        <nav>
          {navigation.map(([label, href]) => (
            <a className={href === "#portfolio" ? "nav-playground" : undefined} key={href} href={href}>{label}</a>
          ))}
          <a className="nav-library" href={DIGITAL_LIBRARY_URL} target="_blank" rel="noopener">{DIGITAL_LIBRARY_LABEL}</a>
        </nav>
        <div className="header-quick-links">
          <a className="header-library" href={DIGITAL_LIBRARY_URL} target="_blank" rel="noopener">{DIGITAL_LIBRARY_LABEL}</a>
          <a className="header-playground" href="#portfolio"><span>NEW</span> 콘텐츠 체험</a>
          <a className="header-contact" href="#contact">강의 문의</a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">AI EDUCATION · CONTENT · WRITING</p>
          <h1>
            <span>AI가 낯선 사람도,</span>
            <span>자신의 이야기를</span>
            <span>콘텐츠로 만들 수 있도록</span>
          </h1>
          <span className="gold-line" aria-hidden="true" />
          <p className="hero-intro">
            AI강사 김주연 <i>—</i> 한국AI콘텐츠연구소 전임강사 · 작가 · 인지훈련강사
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">강의 의뢰하기</a>
            <a className="button secondary" href="#programs">강의 분야 보기</a>
          </div>
          <a className="hero-playground-link" href="#portfolio">
            <span>NEW</span>
            <strong>AI 콘텐츠 체험하기</strong>
            <em>직접 만든 웹게임 4종</em>
            <b aria-hidden="true">→</b>
          </a>
          <div className="proofs" aria-label="주요 성과">
            <span><b />300명 온라인 특강</span>
            <span><b />공공·복지·교육기관 출강</span>
            <span><b />저서 18권</span>
          </div>
        </div>

        <div className="portrait-wrap" aria-label="AI강사 김주연 프로필 사진">
          <span className="portrait-outline" aria-hidden="true" />
          <span className="portrait-shadow" aria-hidden="true" />
          <img src="/kim-juyeon-portrait.webp" alt="네이비 정장을 입은 AI강사 김주연" />
        </div>
      </section>

      <section className="about-preview" id="about">
        <div className="section-heading centered">
          <p className="section-kicker">ABOUT KIM JU YEON</p>
          <h2>기술보다 사람을 먼저 생각하는<br />따뜻한 AI 교육</h2>
          <p>어려운 기능을 설명하는 데서 멈추지 않고, 배운 사람이 자신의 이야기와 경험을 실제 결과물로<br /><span className="keep-together">완성하도록 돕습니다.</span></p>
        </div>
        <div className="about-grid">
          <article>
            <span>강사</span>
            <h3>쉽게 배우고<br />바로 활용하도록</h3>
            <p>처음 AI를 만나는 분도 차근차근 따라올 수 있도록 눈높이에 맞춰 설명하고 충분한 실습 시간을 제공합니다.</p>
          </article>
          <article>
            <span>작가</span>
            <h3>평범한 경험을<br />특별한 콘텐츠로</h3>
            <p>누구에게나 있는 삶의 이야기를 글과 이미지, 책과 영상이라는 따뜻한 결과물로 연결합니다.</p>
          </article>
          <article>
            <span>동행자</span>
            <h3>배움의 속도가 달라도<br />끝까지 함께</h3>
            <p>시니어와 중장년, 디지털 입문자의 속도를 존중하며 ‘나도 할 수 있다’는 자신감을 함께 만듭니다.</p>
          </article>
        </div>
      </section>

      <section className="programs section-pad" id="programs">
        <div className="section-heading split-heading">
          <div>
            <p className="section-kicker">LECTURE PROGRAMS</p>
            <h2>배우고 끝나는 강의가 아닌,<br />결과물이 남는 교육</h2>
          </div>
          <p>기관과 수강생의 목적, 연령, 디지털 숙련도에 맞춰 입문 강의부터 실습형 프로젝트까지 구성합니다.</p>
        </div>
        <div className="program-grid">
          {programs.map((program) => (
            <article className="program-card" key={program.no}>
              <div className="card-top"><span>{program.no}</span><b aria-hidden="true">↗</b></div>
              <h3>{program.title}</h3>
              <p>{program.text}</p>
              <div className="tags">{program.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="method-section">
        <div className="method-copy">
          <p className="section-kicker">HOW I TEACH</p>
          <h2>
            <span>한 사람도</span>
            <span>놓치지 않는</span>
            <span>김주연 강사의 수업</span>
          </h2>
          <p>설명은 짧고 명확하게, 실습은 충분하게. 수강생이 자신의 손으로 완성하고 서로의 결과를 나누는 순간까지 함께합니다.</p>
          <a href="#contact">우리 기관에 맞는 강의 상담하기 <span>→</span></a>
        </div>
        <ol className="method-list">
          <li><span>01</span><div><h3>눈높이에 맞춘 쉬운 설명</h3><p>어려운 용어 대신 익숙한 사례와 큰 화면, 단계별 안내로 진행합니다.</p></div></li>
          <li><span>02</span><div><h3>따라 하며 익히는 충분한 실습</h3><p>도구를 직접 사용하고 막히는 부분을 바로 해결하며 자신감을 키웁니다.</p></div></li>
          <li><span>03</span><div><h3>나만의 결과물 완성</h3><p>문서, 이미지, 영상, 책 등 수업 이후에도 활용할 수 있는 결과를 남깁니다.</p></div></li>
        </ol>
      </section>

      <section className="career section-pad" id="career">
        <div className="section-heading split-heading">
          <div><p className="section-kicker">LECTURE EXPERIENCE</p><h2>사람과 현장에서<br />쌓아온 교육 경험</h2></div>
          <p>공공기관, 복지기관, 교육 현장과 온라인에서 생성형 AI와 인지훈련, 콘텐츠 제작 교육을 진행하고 있습니다.</p>
        </div>
        <div className="career-list">
          {career.map(([year, title, desc]) => (
            <article key={title}><span>{year}</span><h3>{title}</h3><p>{desc}</p></article>
          ))}
        </div>
        <div className="roles">
          <p>현재 활동</p>
          <div>
            <span>한국AI콘텐츠연구소 1기 전임강사</span>
            <span>브레인아카데미 인지훈련강사</span>
            <span>대한노인회 금천지회 시니어 강사</span>
            <span>작가</span>
          </div>
        </div>
      </section>

      <section className="books section-pad" id="books">
        <div className="section-heading centered light">
          <p className="section-kicker">BOOKS &amp; STORIES</p>
          <h2>삶을 기록하고,<br />따뜻한 콘텐츠로 전합니다</h2>
          <p>전자책과 종이책으로 총 18권을 출간했습니다. 글쓰기는 김주연 강사의 AI 교육을 사람의 이야기와 연결하는 특별한 힘입니다.</p>
        </div>
        <div className="digital-library-callout">
          <p>출간 도서 9권을 카드뉴스 · 인포그래픽 · 플래시카드 · 랜덤 퀴즈로 먼저 만나 보세요.</p>
          <a href={DIGITAL_LIBRARY_URL} target="_blank" rel="noopener">{DIGITAL_LIBRARY_LABEL}</a>
        </div>
        <div className="book-grid">
          {books.map((book) => (
            <article key={book.no}>
              <div className="book-cover">
                <span>{book.no}</span>
                {book.badge && <em>{book.badge}</em>}
                <img src={book.image} alt={`김주연 저서 『${book.titleText}』 표지`} />
              </div>
              <div className="book-info">
                <h3>{book.title}</h3>
                <p>{book.desc}</p>
                <div className="book-actions" aria-label={`『${book.titleText}』 구매 링크`}>
                  {book.paperUrl && (
                    <a href={book.paperUrl} target="_blank" rel="noopener noreferrer">
                      종이책 보기 <b aria-hidden="true">↗</b>
                    </a>
                  )}
                  {book.ebookUrl && (
                    <a href={book.ebookUrl} target="_blank" rel="noopener noreferrer">
                      전자책 보기 <b aria-hidden="true">↗</b>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="education-columns section-pad" id="columns" aria-labelledby="columns-title">
        <div className="section-heading"><p className="section-kicker">LEARN &amp; PRACTICE</p><h2 id="columns-title">생활에 바로 쓰는<br />쉬운 AI 교육 칼럼</h2></div>
        <div className="column-list">{allColumns.slice(0, 3).map(column => <article className="column-item" key={column.slug}>
          <p className="column-meta">{column.category} · <time dateTime={column.date}>{column.date}</time></p>
          <h3><a href={`/columns/${column.slug}`}>{column.title} ↗</a></h3><p>{column.description}</p>
        </article>)}</div><a className="column-back" href="/columns">교육 칼럼 모두 보기 →</a>
      </section>

      <BlogPosts />

      <section className="qualifications section-pad">
        <div className="section-heading split-heading compact">
          <div><p className="section-kicker">QUALIFICATIONS</p><h2>전문 자격과<br />교육 역량</h2></div>
          <div className="qualification-list">{qualifications.map((item) => <span key={item}>{item}</span>)}<span>{identity.award}</span></div>
        </div>
      </section>

      <section className="playground section-pad" id="portfolio">
        <div className="section-heading split-heading light">
          <div>
            <p className="section-kicker">AI CONTENT PORTFOLIO</p>
            <h2>직접 만든 AI 콘텐츠를<br /><span>체험해보세요</span></h2>
          </div>
          <p>강의에서 설명하는 AI 활용을 실제 결과물로 보여드립니다. AI와 함께 기획하고 완성한 네 가지 웹게임을 설치 없이 휴대폰과 컴퓨터에서 직접 체험해보세요.</p>
        </div>
        <div className="playground-grid">
          {playgroundGames.map((game) => (
            <article className="game-card" key={game.href}>
              <a href={game.href} target="_blank" rel="noopener noreferrer" aria-label={`${game.title} 게임 체험하기`}>
                <div className="game-preview">
                  <img src={game.image} alt="" />
                  <span>{game.category}</span>
                </div>
                <div className="game-copy">
                  <h3>{game.title}</h3>
                  <p>{game.description}</p>
                  <small>{game.skills}</small>
                  <strong>게임 체험하기</strong>
                </div>
              </a>
            </article>
          ))}
        </div>
        <p className="playground-note">※ 사운드는 브라우저 정책에 따라 게임 화면을 처음 누른 뒤 재생됩니다.</p>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-card">
          <div>
            <p className="section-kicker">LECTURE INQUIRY</p>
            <h2>AI가 쉬워지는<br />순간을 함께<br />만들겠습니다</h2>
            <p className="contact-description">
              교육 대상, 인원, 시간과 희망 주제를<br />
              알려주시면 기관에 맞는 강의를<br />
              제안해드립니다.
            </p>
          </div>
          <div className="contact-links">
            <a href="tel:01030243529"><span>전화</span><strong>010-3024-3529</strong><b>↗</b></a>
            <a href="mailto:juyeonk65@hanmail.net"><span>이메일</span><strong>juyeonk65@hanmail.net</strong><b>↗</b></a>
            <a href="https://blog.naver.com/aibuddy3529" target="_blank" rel="noreferrer"><span>블로그</span><strong>blog.naver.com/aibuddy3529</strong><b>↗</b></a>
            <a href="https://litt.ly/juyeonk65" target="_blank" rel="noreferrer"><span>프로필</span><strong>litt.ly/juyeonk65</strong><b>↗</b></a>
          </div>
        </div>
      </section>

      <FAQ />

      <footer>
        <div className="footer-brand"><strong>김주연</strong><span>AI EDUCATOR &amp; AUTHOR</span></div>
        <div className="social-links">
          <a href="https://blog.naver.com/aibuddy3529" target="_blank" rel="noreferrer">Blog</a>
          <a href="https://www.youtube.com/@yeoni_genai" target="_blank" rel="noreferrer">YouTube</a>
          <a href="https://www.instagram.com/juyeoni1503" target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <p>© 2026 KIM JU YEON. All rights reserved.</p>
      </footer>
    </main>
  );
}
