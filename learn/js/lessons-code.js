/* Programming for Grade 11 and 12. */
ESI.lesson('html', 'HTML',
`HTML describes what is on a web page. It uses tags, usually an opening and a closing one.
- <h1> to <h6>: headings
- <p>: paragraph
- <a href="…">: link
- <ul> and <li>: list
- <img src="…" alt="…">: picture`,
`<h1>My school</h1>
<p>I am learning <b>HTML</b>.</p>
<ul>
  <li>Maths</li>
  <li>Physics</li>
</ul>`,
[['Which tag makes the largest heading?', '<h1>', '<h6>', '<head>', '<big>', 'h1 is the top level.'],
 ['Which tag makes a link?', '<a>', '<link>', '<p>', '<url>', 'With the href attribute.'],
 ['What does alt on an image give?', 'A text description', 'A colour', 'A size', 'A link', 'Screen readers use it.'],
 ['HTML is used to', 'structure a page', 'store a database', 'compile Java', 'connect a printer', 'Markup for content.']]);

ESI.lesson('css', 'CSS',
`CSS controls how a page looks.
= selector { property: value; }
- h1 selects all h1 elements.
- .name selects a class, #name selects an id.
- margin is space outside a box; padding is space inside it.`,
`<style>
  h1 { color: teal; }
  .box { padding: 12px; border: 2px solid orange; }
</style>
<h1>Hello</h1>
<div class="box">A box with padding</div>`,
[['Which property changes text colour?', 'color', 'text', 'font', 'paint', 'color: red;'],
 ['How do you select the class "box"?', '.box', '#box', 'box', '*box', 'A dot means class.'],
 ['Space inside the border is', 'padding', 'margin', 'outline', 'gap', 'Margin is outside.'],
 ['CSS stands for', 'Cascading Style Sheets', 'Computer Style System', 'Creative Screen Sheets', 'Code Sorting Set', 'Styles cascade.']]);

ESI.lesson('js', 'JavaScript',
`JavaScript makes a page do things.
- let and const make variables.
- A function is a named piece of code.
- if and for control what runs.`,
`<button id="b">Press me</button>
<p id="out">0</p>
<script>
  let count = 0;
  document.getElementById('b').onclick = function () {
    count = count + 1;
    document.getElementById('out').textContent = count;
  };
</script>`,
[['Which keyword makes a variable that cannot be reassigned?', 'const', 'let', 'var', 'fix', 'const is constant.'],
 ['What is 2 + "3" in JavaScript?', '"23"', '5', '6', 'an error', 'A number joins a string as text.'],
 ['Which shows a message box?', 'alert("Hi")', 'print("Hi")', 'echo "Hi"', 'System.out("Hi")', 'alert belongs to the browser.'],
 ['=== checks', 'value and type', 'value only', 'type only', 'assignment', 'Strict equality.']]);

ESI.lesson('php', 'PHP',
`PHP runs on a web server and builds pages before they reach the browser. It needs a server (for example XAMPP) to run.
- Code sits between <?php and ?>.
- Variables start with $.
- echo prints text.
- Never put user input straight into an SQL query: use prepared statements.`,
`<?php
$name = "Chaltu";
$marks = [80, 92, 75];
$average = array_sum($marks) / count($marks);
echo "Hello $name, your average is " . round($average, 1);
?>`,
[['PHP variables start with', '$', '@', '#', '&', 'For example $name.'],
 ['Which prints text?', 'echo', 'say', 'console.log', 'printf only', 'echo "text";'],
 ['PHP code runs on the', 'server', 'phone screen', 'keyboard', 'CSS file', 'The browser receives the result.'],
 ['Which operator joins strings in PHP?', '.', '+', '&', ',', 'The dot.']]);

ESI.lesson('java', 'Java basics',
`Java is compiled and strongly typed.
- Every program has a class.
- It starts at the main method.
- Types include int, double, boolean and String.
- Each statement ends with ;`,
`public class Main {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 5; i++) {
            sum += i;
        }
        System.out.println("Sum = " + sum);   // Sum = 15
    }
}`,
[['A Java program starts at', 'main', 'start', 'begin', 'init', 'public static void main.'],
 ['Which type holds whole numbers?', 'int', 'String', 'boolean', 'char[]', 'int is integer.'],
 ['What is 7 / 2 with two int values?', '3', '3.5', '4', '2', 'Integer division drops the fraction.'],
 ['Which prints a line?', 'System.out.println', 'print.line', 'echo', 'cout', 'Standard output.']]);

ESI.lesson('python', 'Python basics',
`Python is easy to read. Indentation (the spaces at the start of a line) shows blocks.
- print() shows output.
- A list holds several values: [1, 2, 3].
- for repeats; if chooses.`,
`marks = [80, 92, 75]
total = 0
for m in marks:
    total += m
average = total / len(marks)
if average >= 50:
    print("Pass", round(average, 1))   # Pass 82.3`,
[['What shows output in Python?', 'print()', 'echo', 'printf', 'output()', 'A built-in function.'],
 ['What is len([4, 5, 6])?', '3', '6', '15', '4', 'The number of items.'],
 ['What is 7 // 2?', '3', '3.5', '4', '1', 'Floor division.'],
 ['What groups code into a block?', 'Indentation', 'Braces', 'Brackets', 'Semicolons', 'Spaces at the line start.']]);

/* Videos posted in our Telegram group, as [message number, title]. The files stay in Telegram. */
ESI.videoBase = 'https://t.me/wi4fPOHkHdUyNTA0/';
ESI.videos = {
  html: [[67, '1. Introduction to HTML'], [68, '2. What is HTML?'], [69, '3. Tags and elements'],
    [70, '4. Setting up the system'], [106, '5. Basic structure']]
};
ESI.pdfs = {
  html: [[104, '10.1 HTML tags'], [105, '11.1 HTML notes']]
};
