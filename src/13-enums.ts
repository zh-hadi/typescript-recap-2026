

enum Direction {
    Up=8,
    Down,
    Left,
    Right,
}

let dir: Direction = Direction.Right;

// string enum

enum Status1 {
    Pending = "PENDING",
    Approved = "APPROVED",
    Rejected = "REJECTED"
}

let stat: Status1 = Status1.Approved;


const enum HttpStatus {
    OK =200,
    BarRequest =400,
    Unauthorized = 401,
    NotFound = 404,
}

function handleResponse(status: HttpStatus): void {
    if(status === HttpStatus.OK){
        console.log("Success!")
    }
}
