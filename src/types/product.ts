export default interface ProductType{
    title: string,
    imgUrl: string,
    description?: string,
    price: number,
    quantity: number,
    createdAt: Date,
    _id?: string
}