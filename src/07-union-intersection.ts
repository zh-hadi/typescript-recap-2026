// Union types (OR)
type Status = "pending" | "approved" | "rejected";
function setStatus(status: Status): void {
    console.log(`Status set to: ${status}`)
}

setStatus("rejected");

// Intersection types (AND)

interface  Colorful {
    color: string;
}

interface Circle {
    redius: number;
}

type ColorfullCircle = Colorful & Circle;

let myCircle: ColorfullCircle = {
    color: 'red',
    redius: 20
}