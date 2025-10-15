class BetterArray{
    #items;

    constructor(){
        this.#items=[];
    }

    getItems(){
        return [this.#items];
    }

    addItem(item){
        this.#items.push(item);
    }

    removeItem(itemtoDelete){
        this.#items=this.#items.filter((item)=>item!==itemtoDelete);
    }


    modifyItem(itemToChange,newValue){
        const index=this.#items.indexOf(itemToChange);
        if(index!==-1){
            this.#items[index]=newValue;
        }
    }
    
}


const array=new BetterArray();
array.addItem('Bangladesh');
array.addItem('Canada');
array.addItem('Germany');
console.log(array.getItems());
array.removeItem('Canada');
console.log(array.getItems());
array.modifyItem('Germany','Made in Germany');




    