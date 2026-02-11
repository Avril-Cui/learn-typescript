// Types
let id: number = 5
let company: string = 'Avril'
let isPublished: boolean = true
let x: any = 'Hello'

// Composite types
let ids: number[] = [1,2,3,4,5]
let arr: any[] = [1, true, 'Hello']

// Tuple
let person: [number, string, boolean] = [1, 'Brad', true]
// Tuple Array
let employee: [number, string][]
employee = [
    [1, 'Avril'],
    [2, 'Friday']
]

// Union
let uid: string | number
uid = 22
uid = 'Hello'

// Enum
enum Direction1 {
    Up = "Up",
    Down = "Down",
    Left = "Left",
    Right = "Right"
}

// Objects
type User = {
    id: number,
    name: string
}

const user: User = {
    id: 1,
    name: 'John',
}

// Type Assertion
let cid: any = 1
let customerId = <number>cid // same value but a specific type

// Functions
// Define types of all inputs and outputs
function addNum(x: number, y: number): number {
    return x + y
}

// Void
function log(message: string | number): void {
    console.log(message)
}

// Interfaces: custom type
interface UserInterface {
    readonly id: number, // readonly properly
    name: string,
    age?: number // optional
}

const user1: UserInterface = {
    id: 1,
    name: 'John',
}

interface MathFunc {
    (x: number, y: number): number
}

const add: MathFunc = (x: number, y: number): number => x + y
const sub: MathFunc = (x: number, y: number): number => x - y

// Classes
interface PersonInterface {
    id: number
    name: string
    register(): string
}

class Person implements PersonInterface {
    id: number
    name: string

    constructor(id: number, name: string) {
        this.id = id
        this.name = name
    }

    register(){
        return `${this.name} is now registered`
    }
}

const avril = new Person(1, 'Avril')

class Employee extends Person {
    position: string

    constructor(id: number, name: string, position: string) {
        super(id, name)
        this.position = position
    }
}

const emp = new Employee(100, 'Friday', 'Developer')
console.log(emp.register())


// Generics
function getArray<T>(items: T[]): T[] {
    return new Array().concat(items)
}

let numArray = getArray<number>([1,2,3,4])
let strArray = getArray<string>(['avril', 'friday'])

// numArray.push('hello') will show error