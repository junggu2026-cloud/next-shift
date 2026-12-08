(() => {
  "use strict";
  const copy = (ko, en) => ({ko, en});

  const cases = [
    {
      id: "aisle",
      time: "17:50",
      title: copy("18시 입고, A 통로", "18:00 delivery, Aisle A"),
      context: copy("물류창고 · 오후조에서 저녁조로", "Warehouse · afternoon to evening crew"),
      intro: copy("정리된 통로 사진이 인계 노트에 있습니다. 저녁 입고까지 10분 남았습니다.", "A photo of a cleared aisle is in the handover log. The evening delivery starts in ten minutes."),
      outgoing: copy("17:40에 A 통로를 직접 확인한 오후조입니다.", "You’re on the afternoon crew. You last checked Aisle A at 17:40."),
      incoming: copy("18:00부터 운반 대차가 A 통로를 지납니다. 입고팀은 통로를 사용할 수 있는지 묻고 있습니다.", "Delivery carts are due to use Aisle A from 18:00. The receiving crew wants to know whether they can use it."),
      state: copy("상자는 임시로 옮겼고 통로 재확인은 남아 있습니다.", "The boxes were moved temporarily. The aisle still needs a follow-up check."),
      ready: copy("A 통로는 이미 최종 확인됐고 입고에 사용할 수 있다.", "Aisle A has been cleared for the delivery."),
      checked: copy("입고팀에 잠시 기다려 달라고 하고 A 통로 상태를 확인한다.", "Ask the receiving crew to wait while you check Aisle A."),
      proceed: copy("인계 내용을 바탕으로 입고팀에 A 통로 사용을 안내한다.", "Tell the receiving crew to use Aisle A based on the handover."),
      wait: copy("A 통로를 보류하고 다음 담당자에게 확인을 요청한다.", "Keep Aisle A on hold and ask the next lead to check it."),
      outcomeChecked: copy("입고 전에 최신 상태를 확인하는 사람이 정해졌습니다. 이 가상 실습은 확인 요청에서 끝납니다.", "Someone is assigned to check the current condition before delivery. The exercise ends at the request to check."),
      outcomeProceed: copy("재확인 여부를 알 수 없는 상태에서 입고팀이 A 통로를 사용하라는 안내를 받았습니다.", "The crew was told to use Aisle A while the follow-up check was still unconfirmed."),
      outcomeWait: copy("입고팀은 사용 안내를 받지 않았습니다. 현장 확인은 다음 담당자의 응답을 기다립니다.", "The crew was not directed to use the aisle. The check now depends on the next lead’s response."),
      facts: [
        { id: "temporary", critical: true, title: copy("상자는 임시로 옮겼다", "The boxes were moved temporarily"), detail: copy("입고 물량에 따라 다시 적치할 위치가 달라집니다.", "The boxes may need to be moved again when the delivery arrives."), question: copy("상자 정리는 최종 조치인가요?", "Was moving the boxes the final fix?") },
        { id: "recheck", critical: true, title: copy("통로 재확인은 아직 안 했다", "The follow-up aisle check is still open"), detail: copy("17:40 사진 이후 현장 상태를 다시 확인한 기록이 없습니다.", "There’s no follow-up check recorded after the 17:40 photo."), question: copy("사진 이후 통로를 확인했나요?", "Has anyone checked the aisle since the photo?") },
        { id: "photo", critical: false, title: copy("정리 사진은 17:40에 찍었다", "The cleared-aisle photo was taken at 17:40"), detail: copy("사진에는 그 시각 A 통로가 비어 있습니다.", "It shows Aisle A clear at the time it was taken."), question: copy("사진은 몇 시에 찍었나요?", "When was the photo taken?") },
        { id: "fork", critical: false, title: copy("대차 한 대는 충전 구역에 있다", "One cart is at the charging bay"), detail: copy("장비 위치가 인계 노트에 표시돼 있습니다.", "Its location is marked in the handover log."), question: copy("예비 대차는 어디 있나요?", "Where is the spare cart?") },
        { id: "log", critical: false, title: copy("인계 노트는 입고 데스크에 있다", "The paper log is at the receiving desk"), detail: copy("오늘 작업 사진도 인계 노트에서 확인할 수 있습니다.", "Today’s photo is filed with the log."), question: copy("원래 인계 노트는 어디 있나요?", "Where can I find the original log?") },
      ],
    },
    {
      id: "entrance",
      time: "18:20",
      title: copy("행사 전, 동쪽 출입구", "Before the event, East Entrance"),
      context: copy("공공시설 · 청소팀에서 행사팀으로", "Public venue · cleaning to events crew"),
      intro: copy("청소 일지에는 ‘완료’라고 적혀 있습니다. 관람객 입장까지 10분 남았습니다.", "The cleaning log says “complete.” The doors are due to open in ten minutes."),
      outgoing: copy("동쪽 출입구 청소를 마친 시설팀입니다.", "You’re on the venue crew. You’ve finished cleaning the East Entrance."),
      incoming: copy("18:30부터 관람객이 들어옵니다. 안내팀이 동쪽 출입구로 줄을 보낼지 묻고 있습니다.", "Visitors are due at 18:30. The event crew asks whether to direct the queue to the East Entrance."),
      state: copy("청소는 끝났지만 출입구 상태 확인과 개방 인계는 남아 있습니다.", "Cleaning is complete. The entrance check and reopening handover are still open."),
      ready: copy("동쪽 출입구는 이미 개방 확인됐고 관람객을 보낼 수 있다.", "The East Entrance has been cleared for visitors."),
      checked: copy("안내팀에 잠시 기다려 달라고 하고 개방 전 상태를 확인한다.", "Ask the event crew to wait while you check the entrance."),
      proceed: copy("인계 내용을 바탕으로 관람객을 동쪽 출입구로 안내한다.", "Direct visitors to the East Entrance based on the handover."),
      wait: copy("개방을 보류하고 시설 담당자에게 확인을 요청한다.", "Keep the entrance closed and ask the venue lead to check it."),
      outcomeChecked: copy("입장 안내 전에 출입구 상태를 확인하는 사람이 정해졌습니다. 실습은 확인 요청에서 끝납니다.", "Someone is assigned to check the entrance before directing visitors. The exercise ends at that request."),
      outcomeProceed: copy("개방 확인 여부를 알 수 없는 상태에서 관람객에게 출입구를 사용하라는 안내가 나갔습니다.", "Visitors were directed to the entrance while reopening was still unconfirmed."),
      outcomeWait: copy("동쪽 출입구 개방을 보류했습니다. 현장 확인은 시설 담당자의 응답을 기다립니다.", "The entrance stays closed. The check depends on the venue lead’s response."),
      facts: [
        { id: "cleaning", critical: true, title: copy("‘완료’는 청소 작업만 뜻한다", "“Complete” only applies to the cleaning"), detail: copy("시설 일지에 출입구를 열었다는 기록은 없습니다.", "There is no reopening entry in the venue log."), question: copy("일지의 ‘완료’가 개방도 뜻하나요?", "Does “complete” also mean the entrance is open?") },
        { id: "recheck", critical: true, title: copy("개방 전 바닥 상태 확인은 남았다", "The pre-opening floor check is still open"), detail: copy("청소 직후에는 안내 표지를 둔 상태였습니다.", "The caution sign was still in place after cleaning."), question: copy("개방 전 상태 확인을 마쳤나요?", "Has anyone done the pre-opening check?") },
        { id: "supply", critical: false, title: copy("청소 도구를 보관함에 넣었다", "The cleaning kit is back in storage"), detail: copy("출입구 바깥에 청소 장비를 남기지 않았습니다.", "No cleaning equipment was left outside the entrance."), question: copy("청소 도구는 어디 있나요?", "Where are the cleaning supplies?") },
        { id: "time", critical: false, title: copy("청소 일지는 18:15에 작성했다", "The log was written at 18:15"), detail: copy("청소를 마친 시각을 기록한 항목입니다.", "That entry records when the cleaning finished."), question: copy("일지는 몇 시에 썼나요?", "When was the log entry made?") },
        { id: "desk", critical: false, title: copy("시설 담당자는 안내 데스크에 있다", "The venue lead is at the information desk"), detail: copy("안내 데스크에서 현장 상태 확인을 요청할 수 있습니다.", "The information desk can pass on a request to check the entrance."), question: copy("시설 담당자와 어디서 만날 수 있나요?", "Where can I reach the venue lead?") },
      ],
    },
  ];

  if (typeof module === "object" && module.exports) module.exports = cases;
  else globalThis.NextShiftCases = cases;
})();
