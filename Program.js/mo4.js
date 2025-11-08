const USER_COUNT = 5000;
let userA = [];
let userB = [];

const createUser = (id) => ({id: `user ${id}`, name: `user ${id}` });

for(let i = 0; i < USER_COUNT; i++){
    userA.push(createUser(i));
    userB.push(createUser(i + 25000));
}


const commonFriendsFast = () => {
    const commonFriends = [];

    const startTime = performance.now();
    userA.forEach((userA) => {
        userB.forEach((userB) => {
            if(userA.id === userB.id){
                commonFriends.push(userB);
            }
        });
    });

    const endTime = performance.now();

    return {
        count: commonFriends.length, timetooktofinish: endTime - startTime
    };

    
};

console.log(commonFriendsSlow(userA, userB));