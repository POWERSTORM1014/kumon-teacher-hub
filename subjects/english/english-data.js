// subjects/english/english-data.js
// 영어 전용 큐레이션 데이터 — 교재 목록/목차. bookId는 항상 PDF 파일명(확장자 제외).
// AnnotationEngine과는 무관한 순수 콘텐츠 데이터라 여기 과목 폴더에 둔다.
// (PAGE_MAPS는 아직 단원별 목차/요점정리를 정리해두지 않아 비워둔다 — viewer.js는
// PAGE_MAPS[bookId]가 없으면 "N페이지" 같은 기본 라벨로 자동 대체하므로 정상 동작한다.)

// pdf/kumon-english-*.pdf를 인식해서 자료실 목록에 그대로 노출한다.
const MATERIALS = [
  { file: 'kumon-english-C-121-130.pdf', subject: '영어', stage: 'C', range: 'C121~C130', icon: '🔤', category: 'textbook', label: 'C단계 교재 (C121~C130)', archived: true }, // 초기 샘플(구방식) — 자료실 화면에서 숨김(2026-10-11)
  { file: 'kumon-english-C-131-140.pdf', subject: '영어', stage: 'C', range: 'C131~C140', icon: '🔡', category: 'textbook', label: 'C단계 교재 (C131~C140)', archived: true }, // 초기 샘플(구방식) — 자료실 화면에서 숨김(2026-10-11)
  { bookId: 'kumon-english-004-5A', kind: 'image', subject: '영어', stage: '5A', range: '1~200장', icon: '🔤', category: 'textbook', label: '5A단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-005-4A', kind: 'image', subject: '영어', stage: '4A', range: '1~200장', icon: '🔤', category: 'textbook', label: '4A단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-006-3A', kind: 'image', subject: '영어', stage: '3A', range: '1~200장', icon: '🔤', category: 'textbook', label: '3A단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-007-2A', kind: 'image', subject: '영어', stage: '2A', range: '1~200장', icon: '🔤', category: 'textbook', label: '2A단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-008-A', kind: 'image', subject: '영어', stage: 'A', range: '1~200장', icon: '🔤', category: 'textbook', label: 'A단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-009-B', kind: 'image', subject: '영어', stage: 'B', range: '1~200장', icon: '🔤', category: 'textbook', label: 'B단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-010-C', kind: 'image', subject: '영어', stage: 'C', range: '1~200장', icon: '🔤', category: 'textbook', label: 'C단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-011-D', kind: 'image', subject: '영어', stage: 'D', range: '1~200장', icon: '🔤', category: 'textbook', label: 'D단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-012-E', kind: 'image', subject: '영어', stage: 'E', range: '1~200장', icon: '🔤', category: 'textbook', label: 'E단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-013-F', kind: 'image', subject: '영어', stage: 'F', range: '1~200장', icon: '🔤', category: 'textbook', label: 'F단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-014-G', kind: 'image', subject: '영어', stage: 'G', range: '1~200장', icon: '🔤', category: 'textbook', label: 'G단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-015-H', kind: 'image', subject: '영어', stage: 'H', range: '1~200장', icon: '🔤', category: 'textbook', label: 'H단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-016-I', kind: 'image', subject: '영어', stage: 'I', range: '1~200장', icon: '🔤', category: 'textbook', label: 'I단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-017-J', kind: 'image', subject: '영어', stage: 'J', range: '1~200장', icon: '🔤', category: 'textbook', label: 'J단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-018-K', kind: 'image', subject: '영어', stage: 'K', range: '1~200장', icon: '🔤', category: 'textbook', label: 'K단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-019-L', kind: 'image', subject: '영어', stage: 'L', range: '1~200장', icon: '🔤', category: 'textbook', label: 'L단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-001-8A', kind: 'image', subject: '영어', stage: '8A', range: '1~200장', icon: '🔤', category: 'textbook', label: '8A단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-002-7A', kind: 'image', subject: '영어', stage: '7A', range: '1~200장', icon: '🔤', category: 'textbook', label: '7A단계 교재 원본+정답 (전체 200장)' },
  { bookId: 'kumon-english-003-6A', kind: 'image', subject: '영어', stage: '6A', range: '1~200장', icon: '🔤', category: 'textbook', label: '6A단계 교재 원본+정답 (전체 200장)' },
];
function bookIdOf(material) { return material.bookId || material.file.replace(/\.pdf$/i, ''); }
function materialByBookId(bookId) { return MATERIALS.find(m => bookIdOf(m) === bookId) || null; }

// 교재별 페이지 지도(PDF 실제 페이지 번호 → 표시 라벨) — 아직 정리된 게 없음.
const PAGE_MAPS = {};

(function buildE004Page5AMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: '5A ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-004-5A'] = entries;
})();

(function buildE005Page4AMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: '4A ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-005-4A'] = entries;
})();

(function buildE006Page3AMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: '3A ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-006-3A'] = entries;
})();

(function buildE007Page2AMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: '2A ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-007-2A'] = entries;
})();

(function buildE008PageAMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'A ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-008-A'] = entries;
})();

(function buildE009PageBMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'B ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-009-B'] = entries;
})();

(function buildE010PageCMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'C ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-010-C'] = entries;
})();

(function buildE011PageDMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'D ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-011-D'] = entries;
})();

(function buildE012PageEMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'E ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-012-E'] = entries;
})();

(function buildE013PageFMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'F ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-013-F'] = entries;
})();

(function buildE014PageGMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'G ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-014-G'] = entries;
})();

(function buildE015PageHMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'H ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-015-H'] = entries;
})();

(function buildE016PageIMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'I ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-016-I'] = entries;
})();

(function buildE017PageJMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'J ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-017-J'] = entries;
})();

(function buildE018PageKMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'K ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-018-K'] = entries;
})();

(function buildE019PageLMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: 'L ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-019-L'] = entries;
})();

(function buildE001Page8AMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: '8A ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-001-8A'] = entries;
})();

(function buildE002Page7AMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: '7A ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-002-7A'] = entries;
})();

(function buildE003Page6AMap() {
  const TOTAL_SHEETS = 200;
  const SIDES = ['a', 'b'];
  const entries = [];
  let pdfPage = 0;
  for (let sheet = 1; sheet <= TOTAL_SHEETS; sheet++) {
    for (const side of SIDES) {
      pdfPage++;
      const label = sheet + side;
      entries.push({ pdf: pdfPage, label, sub: '6A ' + label, type: 'content' });
    }
  }
  PAGE_MAPS['kumon-english-003-6A'] = entries;
})();

// PAGE_MAPS에서 검색 인덱스를 자동 생성 — PAGE_MAPS가 채워지는 순간 검색도 자동으로 살아난다.
function buildSearchIndex() {
  const items = [];
  Object.keys(PAGE_MAPS).forEach(bookId => {
    PAGE_MAPS[bookId].forEach(entry => {
      items.push({ bookId, pdfPage: entry.pdf, label: entry.label, sub: entry.sub || '', keywords: (entry.label + ' ' + (entry.sub || '')).toLowerCase() });
    });
  });
  return items;
}
const SEARCH_INDEX = buildSearchIndex();
