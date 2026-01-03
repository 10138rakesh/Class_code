let family =new Array("Rakesh",20,"ayush",20);
let cousin =["rudra",23,"sameer",22]
let friend =["ayush",20,"xyz",22]
let allMember=family.concat(cousin,friend)
console.log(allMember)
let nums =["a","b","c"]
console.log(nums[1]);
nums.push("Juber");//add at last
nums.unshift("neha");//add at first
nums.pop();//remove the last element
nums.shift();//remove the first element
console.log(nums);

let quote ="wlecome to lpu"
let value =quote.split(" ");
console.log(value);

let data=["a","and","b","and","are","friend"]
let result=data.join()
console.log(result)

let value1=[2,4,8,10 ,16,24]
let result1=value1.every(x=> x%2==0)
console.log(result1)


let data1 =[{
    name:"Rakesh",
    class: "k23pr",
    cgpa:8.1
},{
    name1:"xyz" ,
    class:"k23pr",
    cgpa:7
}]
console.log(data1.cgpa)
let topper =data1.filter(x=>x.cgpa>8)
console.log(topper);


