export class StorageService{
    #storageName;// 스토리지 이름을 나타내는 변수 이름앞에 샵 으로 외부접근 제한 
    constructor(storageName) { // 스토리지 이름을 지정 스토리지 이름에 따라 데이터 구분
        if (!storageName){
            throw new Error("스토리지 이름을 입력해주세요.");
        }

        this.#storageName = storageName;

        if (localStorage.getItem(this.#storageName) === null) {
            this.addItem({title: "강의 준비물", content: "노트, 태블릿 PC"});
            this.addItem({title: "스터디 과제", content: "앱 배포, AWS 계정 생성"});
            this.addItem({title: "마트에서 살 물건", content: "감자, 두부, 계란"});
        }
    }

    #getStorageData(){ // 웹브라우저의 스토리지에서 데이터를 조회합니다. 이름 앞에 샵을 붙였기 때문에 객체 외부에서는 접근할 수없는 비공개 요소 이며 로컬 스토리지에서 데이터를 가져와 있으면 객체로 파싱하고 없으면 기본데이터를 반환하게욉니다.
        const json = localStorage.getItem(this.#storageName);
        if (json){
            return JSON.parse(json);
        }
        return { // 웹 브라우저의 스토리지에 데이터를 저장합니다. 이름 앞에 샵을 붙여 비공개 요소이고 스토리지는 문자열로 저장해야하기 때문에 파싱해서 저장합니다.
            items: [],
            nextId: 1
        }
    }

    #saveStorageData(obj){
        const json = JSON.stringify(obj);
        localStorage.setItem(this.#storageName,json);
    }

    addItem(item){ // 신규 항목을 삽입합니다. 메서드를 호출해 스토리지 데이터를 가져옵니다. 이데이터의 nextId를 새로운 항목의 아이디로 사용하고 다음 항목과 아이디가 겹치지 않도록 nextId 값을 증가시키고 새로운 항목을 추가 하고 스토리지에 저장합니다.
        const storageData = this.#getStorageData();

        item.id = storageData.nextId++;
        storageData.items.push(item);
        this.#saveStorageData(storageData);
    }

    getItems(){ // 조회 메서드를통해 안에있는 items 들을 조회합니다.
        return this.#getStorageData().items;
    }

    getItem(id){ //특정항목 조회를 합니다. items 들중에 id 값이 일치하는것을 조회합니다. 원본데이터 반환이아닌 복사본입니다.
        return this.#getStorageData().items.find(i => i.id === id);
    }

    setItem(item){ // 특정항목을 수정합니다 조회한 값
        const storageData = this.#getStorageData();

        for (let i =0; i<storageData.items.length; i++){
            if (storageData.items[i].id === item.id){
                storageData.items[i] = item;
                break;
            }
        }

        this.#saveStorageData(storageData);
    }

    delItem(id){ // 특정 항목을 삭제합니다.
        const storageData = this.#getStorageData();
        const idx = storageData.items.findIndex(i => i.id === id);

        if (idx > -1){
            storageData.items.splice(idx,1)
            this.#saveStorageData(storageData);
        }
    }
}