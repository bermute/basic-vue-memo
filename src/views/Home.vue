<script setup>
  import {StorageService} from "@/service/StorageService.js";
  import {reactive} from "vue";

  const storageService = new StorageService("myMemo"); // 웹 브라우저의 스토리지 기능을 제공하는 서비스의 인스턴스입니다. new 연산자를 사용해 새로운 스토리지 서비스 인스턴스를 만드는데, 이때 생성자의 인수로 스토리지의 이름인 myMemo를 입력합니다.
  const state = reactive({ // 반응형 상태입니다. 내부에 메모 목록 데이터인 memos 배열이있습니다. 이 배열에 데이터가 추가되거나 삭제되면 자동으로 UI에 반영됩니다.
    memos: []
  });

  // 메모 데이터 삭제
  const remove = (id) => { // ①
    if (!window.confirm('삭제하시겠습니까?')) {
      return;
    }

    // 데이터 삭제
    storageService.delItem(id);

    // 데이터 로드
    state.memos = storageService.getItems();
  }

  (async () => { // 컴포넌트에서 라이프사이클 훅중에서 가장 먼저 실행되는 커스텀 생성 훅입니다. 스토리지 서비스의 getItems 메서드를 호출하고 리턴 데이터를 state.memos에 입력합니다.
    state.memos = storageService.getItems();
  })();
</script>

<template>
  <div class = "memo-list">
    <router-link :to="`/memos/${m.id}`" class = "item" v-for="m in state.memos"> <!---->
      <div class = "d-flex pt-3">
        <div class="pb-3 mb-0 w-100">
          <div class=" d-flex justify-content-between">
            <b>{{m.title}}</b>
            <div>
              <span role="button" @click.prevent="remove(m.id)">삭제</span>
            </div>
          </div>
          <div class="mt-2">{{m.content}}</div>
        </div>
      </div>
    </router-link>
    <router-link to="/memos/add" class="add btn btn-light"> + 추가하기 </router-link>
  </div>
</template>


<style lang="scss" scoped>
.memo-list {
  .item { // 배경과 테두리를 회색으로 지정하고, 여백 등을 지정합니다. 그리고 이 요소에 마우스를 올렸을 때 테두리 색상이 진하게 변경되게 합니다.
    background: #f8f9fa;
    border: 1px solid #eee;
    display: block;
    color: #000;
    text-decoration: none;
    padding: 20px 30px;
    margin: 15px 0;

    &:hover {
      border-color: #aaa;
    }
  }

  .add { // 요소의 스타일 버튼이 가로 영역을 모두 채우고 테두리 여백 색상 등을 지정
    display: block;
    padding: 25px;
    border: 1px solid #eee;
  }
}
</style>