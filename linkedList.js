class Node{
    constructor(value = null){
      this.value = value;
      this.nextNode = null;
    }

}
class LinkedList{
    constructor(){
      this.head = null
    }
    append(value){
      let newNode = new Node(value);
      if(!this.head){
        this.head = newNode;
        return
      }
      let current = this.head
      while (current.nextNode) {
          current = current.nextNode
      }
      current.nextNode = newNode
    }
    prepend(value){
      let newNode = new Node(value);
      if(!this.head){
        this.head = newNode;
        return
      }
      newNode.nextNode = this.head
      this.head = newNode
      let current = this.head
      while (current.nextNode) {
          current = current.nextNode
      }
    }
    size(){
      let current = this.head
      let count = 0
      while(current){
        count += 1
        current = current.nextNode
      }
      return count
    }
    header(){
      return this.head
    }
    tail(){
      let current = this.head
      let tail = null
      while(current){
        if(current.nextNode === null){
          tail = current;
        }
        current = current.nextNode
      }
      return tail
    }
    at(index){
      let current = this.head
      index = parseInt(index)
      let length = this.size()
      if(length === 0||index===NaN||index>length){
        return null
      }
      let count = 0
        while (current) {
          if(index===count){
            return current
          }
          current = current.nextNode
          count+=1
        }
    }
    pop(){
      let current = this.head
      let lastNode = null
      while(current){
        if(current.nextNode === null){
          lastNode.nextNode = null
          return 
        }
        lastNode = current
        current = current.nextNode
      }
    }
    contains(value){
      let current = this.head
      while(current){
        if(current.value === value){
          return true
        }
        current = current.nextNode
      }
      return false
    }
    find(value){
      let current = this.head
      let length = this.size()
      if(length === 0){
        return null
      }
      let count = 0
        while (current) {
          if(current.value === value){
            return count
          }
          current = current.nextNode
          count+=1
        }
        return null
    }
    insertAt(value,index){
      let current = this.head
      index = parseInt(index)
      let length = this.size()
      if(length === 0||index===NaN||index>length){
        return null
      }
      let count = 0
        while (current) {
          if((index-1)===count){
            let newNode = new Node(value);
            if(!this.head){
              this.head = newNode;
              return
            }
            newNode.nextNode = current.nextNode
            current.nextNode = newNode
          }
          current = current.nextNode
          count+=1
        }
    }
    removeAt(index){
      let current = this.head
      index = parseInt(index)
      let length = this.size()
      if(length === 0||index===NaN||index>length){
        return null
      }
      let count = 0
        while (current) {
          if((index-1)===count){
            current.nextNode = current.nextNode.nextNode
          }
          current = current.nextNode
          count+=1
        }
    }
    toString(){
      let current = this.head
      let result = ""
      while (current) {
        result += `(${current.value}) -> `
        current = current.nextNode
      }
      return result += 'null'
    }
}
  
const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString())