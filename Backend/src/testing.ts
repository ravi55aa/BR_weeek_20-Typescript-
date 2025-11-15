
abstract class Parent{
    abstract parentMethod():string;

    methodOverRiding():void{
        console.log("Parent method");
    }

    someOther(){
        console.log("somethig");
    }
}

class ChildClass extends Parent{
    constructor(){
        super();
    }

    parentMethod() {
        console.log("This is childClass");
        return "hellow everyone";
    }

    methodOverRiding():void{
        super.methodOverRiding();
        console.log("this is the child class");
    }
}

let obj=new ChildClass();
obj.parentMethod();
obj.methodOverRiding();