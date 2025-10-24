<script setup>
  import {StorageService} from "@/service/StorageService.js";
  import {reactive} from "vue";
  import {useRoute, useRouter} from "vue-router";


  const storageService = new StorageService("myMemo"); // 웹 브라우저의 스토리지 기능을 제공하는 서비스의 객체 입니다 new 연산자를 사용해 새로운 스토리지 서비스 인스턴스를 만드는데. 이때 생성자의 인수로 myMemo를 입력합니다.
  const router = useRouter(); // 라우터 기능을 제공하는 객체입니다.
  const state = reactive({ // 반응형 상태입니다. 내부에 메모 데이터 입력을 위한 memo객체를 입력하고 값을 초기화합니다 사용자 ui  요소를 통해 값을 입력하면 이객체의 값 반영됩니다.
    memo:{
      id: undefined,
      title:"",
      content:""
    }
  });

  const route = useRoute();

  const submit = () => { // 메모 데이터를 제출하는 메서드입니다. 메모 입력 데이터를 저장하고, 안내 메시지를 출력한 다음 메인 화면으로 이동하게 됩니다.

    if (route.params.id){
      storageService.setItem(state.memo);
    }else {
      storageService.addItem(state.memo);
    }
    window.alert("저장했습니다.");
    router.push({path:"/"});
  };

  (async ()=>{
    if (route.params.id){
      const id = Number.parseInt(route.params.id.toString());
      state.memo = storageService.getItem(id);
    }
  })();
</script>

<template>
  <form class="detail" @submit.prevent="submit"> <!--메모 내용을 입력하는 요소입니다 submit 제출 디렉티브를 활용해 submit 메서드가 호출되게합니다-->
    <div class="mb-3">
      <label for="title" class="form-label">제목</label>
      <input type="text" id="title" class="form-control p-3" v-model="state.memo.title"/> <!--메모의 제목을 입력하는 요소 이요소가 반응형 메모 객체의 제목과 데이터와 양방향 바인딩되도록 v-model 사용-->
    </div>
    <div class="mb-3">
      <label for="content" class="form-label">내용</label>
      <textarea id="content" class="form-control p-3" v-model="state.memo.content"></textarea> <!--내용 -->
    </div>
    <button type="submit" class="btn btn-primary w-100 py-3">저장</button> <!-- 메모 저장 버튼 요소 submit속성으로 form 요소 -->
  </form>
</template>