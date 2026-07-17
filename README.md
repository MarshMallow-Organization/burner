# burner 브랜치

---

## 0. 시작 전에

작업을 시작하기 전에는 항상 통합 브랜치(`dev`)를 최신 상태로 맞춥니다.

```bash
git switch dev      # dev 브랜치로 이동
git pull            # 원격의 최신 커밋 가져오기
```

`main`이 아닌 `dev`에 merge하는 게 목표입니다.

---

## 1. 브랜치 이동하기

```bash
git switch dev
git switch feature/burner-test # 브랜치가 있는 경우
git switch -c feature/burner-test   # 브랜치가 없는 경우
```
현재 브랜치를 기준으로 갈라지므로, **반드시 `dev`에 있는 상태에서 만들어야 합니다.**

---

## 2. 커밋하고 올리기

### 스테이징 → 커밋

```bash
git status                    # 뭐가 바뀌었는지 확인
git add test.ts               # 파일 단위로 추가
git add .                     # 현재 경로 전부
git commit -m "feat: 방 생성 API 구현"
```

### 원격에 올리기
이런 오류가 뜬다면..
```
fatal: The current branch feature/burner-test has no upstream branch.
```

처음 만든 브랜치를 그냥 `git push` 하면 에러가 뜹니다. 그 이유는, **remote에는 해당 브랜치가 없는 상태라 git이 어디에 올려야 하는지 모르기 때문**입니다!! 그래서 처음 한 번만 이렇게 올립니다.

```bash
git push -u origin feature/burner-test
```
이후부터는 그냥 `git push`

---

## 3. PR 올리기 (GitHub 웹)

1. `git push -u origin <브랜치명>` 후 **GitHub 레포 페이지**에 들어갑니다.
2. 상단에 `Compare & pull request` 노란 배너가 떠 있으면 클릭.
   - 배너가 없다면 `Pull requests` 탭 → `New pull request`.
3. **base와 compare를 반드시 확인합니다.**

   ```
   base: dev   ←   compare: feature/burner-test
   ```

   - `base` = 내 코드가 **들어갈 곳** (기본값이 `main`으로 잡혀 있는 경우가 많으니 꼭 `dev`로 바꿉니다)
   - `compare` = 내가 **작업한 브랜치**
4. 아래 `Files changed` 로 눈으로 확인합니다. 
5. 제목/본문 작성 -> `Create pull request`.

### PR 올린 뒤 수정 요청을 받았다면

PR을 새로 만들 필요가 없습니다. 같은 브랜치에 커밋 후 push하면 PR에 자동으로 반영됩니다.

## 4. 머지하기
- 팀원이 PR을 올렸다면 반드시 코드 review 후 merge합니다.
- 만약 CI/CD가 fail이라면 (빨간색 ❌), **merge하면 안 됩니다.**
- CI/CD가 passing이라도 코드를 review하고 논리적으로 문제가 있는지 반드시 확인해주세요.

## 5. PR 머지 후

### 다시 `pull`하기 (중요!!!)
PR 수락, merge도 하나의 commit입니다. merge가 되면 **반드시 `git pull`로 최신화**해야 합니다!! 안 그러면 꼬입니다..

브랜치는 **일회용**입니다. 머지된 순간 역할이 끝났으므로 바로 정리합니다. 안 지우면 브랜치 목록이 금방 수십 개가 되어 아무도 뭘 작업 중인지 알 수 없게 됩니다.

- 원격 브랜치 삭제: 머지 직후 PR 화면에 뜨는 **`Delete branch` 버튼**을 눌러줍니다.
- 로컬: 원격에서 지워도 내 컴퓨터의 브랜치는 그대로 남아 있습니다. 직접 지워야 합니다.
```bash
git switch dev         
git pull               
git branch -d feature/burner-test # 머지가 된 브랜치만 삭제.
```
