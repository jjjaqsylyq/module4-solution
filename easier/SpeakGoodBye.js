// STEP 6: Оборачиваем в IIFE
(function (window) {

  // STEP 7: Создаем объект 'byeSpeaker'
  var byeSpeaker = {};

  var speakWord = "Good Bye";

  // STEP 8: Прикрепляем функцию 'speak' к объекту byeSpeaker
  byeSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // STEP 9: Выставляем объект в глобальную область видимости
  window.byeSpeaker = byeSpeaker;

})(window);
