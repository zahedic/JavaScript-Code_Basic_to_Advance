function highestScore(playerInfo){
   
    var highestScore=playerInfo[0][1];
    var highestScore=playerInfo[0][1];

    for(var x=1; x<playerInfo.length; x++){
        if(highestScore<playerInfo[x][1]){
            highestScore=playerInfo[x][1];
            highestScore=playerInfo[x][0];

        }
    }

}


var playerInfo=[
    ['Kamal',54],
    ['Jamal',43],
    ['Salam',44],
    ['Kalam',54],
    ['Dilam',65],
];

highestScore(playerInfo);
document.write(names);
