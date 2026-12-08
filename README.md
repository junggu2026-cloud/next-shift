# Next Shift · 다음 교대

Two people have different notes about the same workplace. They hand over the shift, choose what happens next, and replay with one more fact. **Open `index.html` in a browser.** Everything needed for the exercise is included locally.

**두 사람이 한 기기를 번갈아 쓰는 안전교육 실습**입니다. 폴더를 풀고 `index.html`을 브라우저에서 열면 시작합니다. 우측 상단에서 한국어와 영어를 바꿀 수 있습니다.

## Run a session · 진행 방법

1. Choose **18:00 delivery, Aisle A** or **Before the event, East Entrance**. Give the device to the outgoing crew. / 실습 사례를 선택하고 이전 조 역할에 기기를 줍니다.
2. The outgoing player shares one to three notes. Pass the device. / 이전 조가 기록을 1~3개 골라 인계합니다.
3. The incoming player can ask one question, then chooses what they think is true and what they would do first. / 다음 조는 확인 질문 한 번을 한 뒤 이해한 상태와 첫 행동을 각각 고릅니다.
4. Reveal both sides. Replay with one additional fact and compare the answers. Download the comparison if the group needs it. / 양쪽 기록을 함께 보고 사실 한 가지를 더 넘긴 뒤 다시 선택합니다. 토의할 결과는 텍스트로 저장할 수 있습니다.

Allow approximately five minutes for the exercise, plus discussion. Pass screens hide the prior role’s notes in ordinary use. Choices live in the page until refresh or reset. The only browser preference stored is the chosen language. Reports contain the case and selected answers. / 실습은 약 5분이며 토의 시간은 별도입니다. 페이지를 다시 불러오거나 새 실습을 시작하면 선택이 지워집니다. 저장되는 설정은 언어 선택이며, 내려받은 기록에는 사례와 선택 결과가 들어 있습니다.

## Debrief · 토의 질문

- Which fact would you want confirmed before the next crew starts work? / 다음 조가 작업을 시작하기 전에 어떤 사실을 확인해야 할까요?
- Which part of your interpretation was an inference from a note? / 전달받은 기록을 바탕으로 어디까지 추정했나요?
- What changed after replay? Which new decision would transfer to another situation? / 재도전에서 무엇이 달라졌고, 다른 상황에서도 어떤 행동을 적용할 수 있을까요?

The situations are fictional. A replay of the same case introduces familiarity. For a follow-up activity, switch roles and use the other case. The result describes the scenario decision and is not a safety qualification, an assessment of real risk, or site-specific instructions. 영국 HSE의 [교대 인계 안내](https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm)를 수업 설계에 참고했습니다. 실제 업무에서는 현장 절차를 따릅니다.

## Develop · 개발

```text
index.html   Browser entry point
cases.js     Two original cases with Korean and English text
engine.js    Handover, clarification and replay rules
app.js       Role screens and UTF-8 comparison export
styles.css   Responsive visual design
```

Run the rules tests with Node.js.

```sh
node --test test/engine.test.cjs
```

The browser runtime has no package dependencies. The app can also be served as static files. License: [MIT](LICENSE).

## Scene artwork · 장면 이미지

File: `assets/warehouse.webp`. Generated with the built-in ImageGen tool and compressed for local use. The image depicts a fictional site.

Generation prompt:

> Use case: stylized-concept. Asset type: wide cover photograph-style background for a bilingual browser training game about an incomplete warehouse shift handover. Show a believable small distribution warehouse receiving area at late afternoon, low eye-level from inside the aisle, road-facing roller door and daylight at the end, neatly stacked ordinary boxes on low pallets off to one side and subtle yellow pedestrian lane floor paint, neutral wall and metal framing. A tiny distant worker in a plain safety vest is optional, no recognizable features. Cinematic editorial realism, natural broad amber practical lighting, impressions of grey concrete and matte industrial navy, restrained color and sharp structural details. Frame for a 16:9 banner, with the loading door and storeroom concentrated near the right 2/3 and a darker broad plain interior on the left for overlaid heading. Pure photographic scene without UI, text, numbers, labels, signage, logos, watermark, hazard incident, or legible writing.
