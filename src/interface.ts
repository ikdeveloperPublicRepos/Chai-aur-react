interface User {
    readonly dbId: number,
    email: string,
    userId: number,
    googleId?: string,
}

const user: User = {
    dbId: 22,
    email: "i@i.com",
    userId: 221,
    googleId: "123456789"
}

// user.dbId = 33 // cannot assign to 'dbId' because it is a read-only property

function takeOrder(order: {type: string, value: number, suger?: boolean}) {
    log(`Order received: ${order.type} with value ${order.value} and suger: ${order.suger}`);
}

function serveOrder(order: {type: string, value: number, suger?: boolean}) {
    log(`Order served: ${order.type} with value ${order.value} and suger: ${order.suger}`);
}

//But we can make it 