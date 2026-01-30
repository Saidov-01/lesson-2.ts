// Array (массив):

// Вариант 1: обычный массив чисел
const arr1: number[] = [1, 2, 3, 4, 5]

// Вариант 2: то же самое, но с использованием дженерика
const arr2: Array<number> = [1, 2, 3, 4, 5]

// Вариант 3: обычный массив строк
const arr3: string[] = ['banana', 'apple', 'peach']

// Вариант 4: то же самое, но с использованием дженерика
const arr4: Array<string> = ['banana', 'apple', 'peach']

// Вариант 5: обычный массив с числами, строками и булевым значением
const arr5: (string | number | boolean)[] = ['Привет', 12, false]

// Вариант 6: то же самое, но с использованием дженерика
const arr6: Array<string | number | boolean> = ['hello', 44, true]



// Tuple (кортеж):

// 1 Задание: Создать переменную с типом кортеж из трех элементов: 
let user: [string, string, number]
user = ['Islam', 'Saidov', 20]

// 2 Задание: Создать кортеж, содержащий несколько любимых цветов:
let colors: [string, string, string] = ["blue", "green", "black"];



// Never:
// 1 Задание: Функцию, которая никогда не завершается

const message = (msg: string): never => {
    throw new Error(msg)
}

message("Ошибка!")

// 2 Задание: Попробовать присвоить переменной типа never какое-либо значение
let e: never
e = 21
e = 'john'
// never — это тип, который не имеет ни одного значения

// 3 Задание: Использовать тип never в качестве возвращаемого типа функции, которая выбрасывает ошибку.
function funcError(message: string): never {
  throw new Error(message);
}



// Object:

// 1 Задание: Создать объект, содержащий информацию о любимой книге.
let book: object = {
    name: '48 законов власти',
    Author: 'Роберт Грин',
    Genre: [
        'Психология',
        'бизнес',
        'политическая',
        'философия'
    ],
    publication: '01.08.2000',

}

// 2 Задание: Создать объект, содержащий информацию Обо мне.
let userInfo: object = {
    name: 'Islam',
    surname: 'Saidov',
    age: 20,
    skills: "IT"
}

// 3 Задание: Написать функцию, которая принимает объект и ничего не возвращает
let logObject = (obj: object): void => {

} 
logObject({name: "Ivan", age: 25})


// Any:
// 1 Задание:
let color: any = 'black'

// 2 Задание:
let a: any = 'string'
let b: any = 32
let obj: any = {
    name: 'Islam',
    age: 20
}
let c: any = false
let v: any = true
let array: any = [1, 2, 3, 4, 5]

// 3 Задание:
let func = (value: any): void => {

}

func('error')
func(23)



// type:
// 1 Задание:
type person = {
    name: String,
    age: number
} 

// 2 Задание:
type Product = {
    name: string,
    age: number,
    inStock: boolean
}

// 3 Задание:
type User = {
    id: number,
    username: string,
    email: string
}

// 4 Задание:
type Account = {
    id: number,
    balance: number
}