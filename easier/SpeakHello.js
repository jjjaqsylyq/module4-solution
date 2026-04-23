// STEP 2: Оберни всё содержимое в IIFE
(function (window) {

  // STEP 3: Создай объект 'helloSpeaker'
  var helloSpeaker = {};

  var speakWord = "Hello";

  // STEP 4: Прикрепи функцию 'speak' к объекту helloSpeaker
  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  // STEP 5: Сделай объект доступным в глобальной области видимости
  window.helloSpeaker = helloSpeaker;

})(window);
