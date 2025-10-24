<template>
  <div class="app">
    <!-- container: 콘텐츠를 감싸는 레이아웃 컨테이너 (가로 폭 제한 + 좌우 여백 자동 적용) -->
    <!-- py-4: 위아래(padding-y)에 1.5rem(약 24px) 여백 -->
    <div class="container py-4">

      <!-- header: 상단 헤더 영역 -->
      <!-- pb-4: 아래쪽(padding-bottom)에 1.5rem 여백 -->
      <!-- mb-4: 아래쪽(margin-bottom)에 1.5rem 여백 -->
      <!-- border-bottom: 하단에 1px 실선(#dee2e6) 테두리 -->
      <header class="pb-4 mb-4 border-bottom">
        <!-- router-link: Vue Router를 사용한 페이지 이동 링크 -->
        <!-- text-dark: 글자색을 어두운 회색으로 지정 -->
        <!-- text-decoration-none: 밑줄 제거 -->
        <router-link to="/" class="text-dark text-decoration-none">
          <!-- fs-4: 글자 크기를 1.5rem 정도로 설정 -->
          <b class="fs-4">Memo Application</b>
        </router-link>
      </header>

      <!-- main: 라우터 뷰가 표시될 메인 콘텐츠 영역 -->
      <main>
        <!-- router-view: 현재 라우트에 해당하는 컴포넌트를 렌더링 -->
        <router-view></router-view>
      </main>

      <!-- footer: 하단 푸터 영역 -->
      <!-- pt-4: 위쪽(padding-top)에 1.5rem 여백 -->
      <!-- mt-4: 위쪽(margin-top)에 1.5rem 여백 -->
      <!-- border-top: 상단에 1px 실선(#dee2e6) 테두리 -->
      <footer class="pt-4 mt-4 border-top">
        &copy; 2024. Memo. All rights reserved.
      </footer>
    </div>
  </div>
</template>
