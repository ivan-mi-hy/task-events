/*
   1. Создайте функцию createButton(). Необходимо, чтобы эта функция осуществила вставку в body тег button с текстом: "Удали меня".
      При клике по button удалить этот button.
*/
export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';
    button.addEventListener('click', (e) => {
        e.target.remove();
    });
    document.body.appendChild(button);
}

/*
   2. Создайте функцию createArrList(arr), в которую передается 1 параметр: arr - массив строк.
      Функция выводит этот массив в виде маркированного списка внутри тега body.
      При наведении курсора мыши на элемент списка у этого элемента создается атрибут title, в котором записан его текст.
*/
export function createArrList(arr) {
    const ul = document.createElement('ul');
    for (let item of arr) {
        const li = document.createElement('li');
        const text = document.createTextNode(item);
        li.appendChild(text);
        ul.appendChild(li);
    }
    ul.addEventListener('mouseover', (e) => {
        if (e.target.tagName != 'LI') return;

        if (e.target.getAttribute('title') == null)
            e.target.setAttribute('title', e.target.innerHTML);
    });
    document.body.appendChild(ul);
}

/*
   3. Создайте функцию createLink(), которая сгенерирует следующую разметку и вставит ее в body:

      <a href="https://tensor.ru/">tensor</a>

      При первом клике по ссылке в конец ее текста через пробел дописывается ее href.
      При следующем клике происходит действие по умолчанию (переход по ссылке в текущей вкладке).
*/
export function createLink() {
    const a = document.createElement('a');
    a.setAttribute('href', 'https://tensor.ru/');
    const text = document.createTextNode('tensor');
    a.appendChild(text);

    let cached = false;

    a.addEventListener('click', (e) => {
        if (!cached) {
            e.preventDefault();
            e.target.textContent = e.target.textContent + ` ${e.target.href}`;
            cached = true;
        }
    });
    document.body.appendChild(a);
}

/*
   4. Создайте функцию createList(), которая сгенерирует следующую разметку и вставит ее в body:

      <ul>
         <li>Пункт</li>
      </ul>
      <button>Добавить пункт</button>

      При клике по элементу li ему в конец текста добавляется восклицательный знак.
      При клике по button в конец списка добавляется новый элемент li с текстом: "Пункт".
      Клик по новому li также добавляет восклицательный знак в конец текста.
*/
export function createList() {
    const ul = document.createElement('ul');
    const li = document.createElement('li');
    const text = document.createTextNode('Пункт');
    li.appendChild(text);
    ul.appendChild(li);

    ul.addEventListener('click', (e) => {
        if (e.target.tagName != 'LI') return;

        e.target.textContent = e.target.textContent + '!';
    });
    document.body.appendChild(ul);

    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';
    button.addEventListener('click', (e) => {
        const li = document.createElement('li');
        const text = document.createTextNode('Пункт');
        li.appendChild(text);
        document.querySelector('ul').appendChild(li);
    });
    document.body.appendChild(button);
}
