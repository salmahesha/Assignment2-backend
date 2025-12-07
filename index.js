const path = require("path");
const os = require("os");
const events = require("events");
const fs = require("fs");
const event = new events();
//#region question1
function printCurrPath(){
    const fileName = __filename;
    const dirName = __dirname;
    console.log({File:fileName , Dir: dirName});
}
printCurrPath();
//#endregion
//#region question2
function returnFileName(pathName){
    return path.basename(pathName);
}
console.log(returnFileName("/user/files/report.pdf"));
//#endregion
//#region question3
function returnPath(obj){
    return path.format(obj);
}
console.log(returnPath({ dir: "/folder", name: "app", ext: ".js"}));
//#endregion
//#region question4
function returnFileExten(pathName){
    return path.extname(path.resolve(pathName));
}
console.log(returnFileExten("/docs/readme.md"));
//#endregion
//#region question5
function parsesPath(pathName){
    return path.parse(path.resolve(pathName));
}
console.log(parsesPath("/home/app/main.js"));

//#endregion
//#region question6
function checkAbsolutePath(pathName){
    return path.isAbsolute(pathName);
}
console.log(checkAbsolutePath("/home/user/file.txt"));

//#endregion
//#region question7
function joinPath(paths){
    return path.join(...paths);
}
console.log(joinPath(["src","components", "App.js"]));

//#endregion
//#region question8
function resolveRelativePath(relPath){
    return path.resolve(relPath);
}
console.log(resolveRelativePath("./index.js"));
//#endregion
//#region question9
function joinTwoPath(path1 , path2){
    return path.join(path1 , path2);
}
console.log(joinTwoPath("/folder1" ,"folder2/file.txt"));
//#endregion
//#region question10
function deleteFile(filePath){
    return fs.unlink(filePath , ()=>{
        console.log(`${filePath} is deleted`);
    })
}
deleteFile("file.txt");
//#endregion
//#region question11
function createFolder(pathFolder){
    fs.mkdirSync(pathFolder, {recursive:true});
    console.log("Success");
}
createFolder("folder1/folder2/folder3");
//#endregion
//#region question12
event.on("start" , ()=>{
    console.log("Welcome event triggered!");
});
event.emit('start');
//#endregion
//#region question13
event.on("login" , (userName)=>{
    console.log(`User logged in : ${userName}`);
});
event.emit('login' , 'Salma');
//#endregion
//#region question14
console.log(fs.readFileSync("./notes.txt" ,{encoding:"utf-8"}));

//#endregion
//#region question15
fs.writeFile("./async.txt" , "async" , ()=>{

})

//#endregion
//#region question16
console.log(fs.existsSync("./notes.txt"));

//#endregion
//#region question17
console.log({platform: os.platform() , Arch: os.arch()});

//#endregion