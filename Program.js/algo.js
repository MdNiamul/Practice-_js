const expensiveTask = (id) => {
    console.log("ran the expensive task for: ", id);
    return {
        id: id, data:'some data for id: ${id}', timestamp: new Date(). getTime(),
    };

};

const getData = (id) => {
    return expensiveTask(id);
};

console.log(getData(123));