export interface Student{
    id?: string,
    name: string,
    email: string,
    course: string
}

export interface AddStudentResponse {
    message: string,
    data: Student
}