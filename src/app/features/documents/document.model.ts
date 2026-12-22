export type Category="educational"|"technical"|"business"|"personal"
export interface DocumentModel{
  id:number,
  title:string,
  text:string,
  category:Category
}

export interface CratedDocumentModel{
  title:string,
  text:string,
  category:Category
}
