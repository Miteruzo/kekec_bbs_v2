export type Post = {
    id:         number
    threadId:   number
    postNo:     number
    name:       string | null
    message:    string | null
    imageUrl:   string | null
    held:       boolean
    sensitive:  boolean
    good:       number
    bad:        number
    createdAt:  string
    updatedAt:  string
    deletedAt:  string | null }

export type Thread = {
    id:           number
    name:         string
    description:  string | null
    postCount:    number
    createdAt:    string
    updatedAt:    string
    deletedAt:    string | null }
