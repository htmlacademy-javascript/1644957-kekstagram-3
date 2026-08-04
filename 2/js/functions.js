function check (string, length) {
  if (string.length <= length) {
    return true;
  } else {
    return false;
  }
}

// Строка короче 20 символов
check('проверяемая строка', 20); // true
// Длина строки ровно 18 символов
check('проверяемая строка', 18); // true
// Строка длиннее 10 символов
check('проверяемая строка', 10); // false

function checkPalindrome (string) {
string = string.toLowerCase().replaceAll(' ', '');
const reversed = string.split('').reverse().join('');
return string === reversed;
}


// Строка является палиндромом
checkPalindrome('топот'); // true
// Несмотря на разный регистр, тоже палиндром
checkPalindrome('ДовОд'); // true
// Это не палиндром
checkPalindrome('Кекс');  // false
// Это палиндром
checkPalindrome('Лёша на полке клопа нашёл '); // true
