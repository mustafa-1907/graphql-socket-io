export const typeDefs = `#graphql
  """
  Errors: every error has extensions.code
    UNAUTHENTICATED   -> no token / invalid token (you need to login)
    FORBIDDEN         -> logged in but not allowed (not the owner)
    NOT_FOUND         -> the user / post / comment does not exist
    BAD_USER_INPUT    -> invalid id or invalid input data
  Auth: every query and mutation needs a valid access token
    (cookie access_token  OR  header Authorization: Bearer <token>)
  """
  scalar DateTime

  # ---------- Types ----------
  type User {
    id: ID!
    firstName: String!
    lastName: String!
    fullName: String!
    "only visible to the owner of the profile, null for everyone else"
    email: String
    gender: String!
    age: Int
    profilePicture: String
  }

  type Post {
    id: ID!
    content: String!
    author: User!
    comments: [Comment!]!
    commentsCount: Int!
    createdAt: DateTime!
    updatedAt: DateTime!
  }

  type Comment {
    id: ID!
    content: String!
    author: User!
    post: Post!
    createdAt: DateTime!
    updatedAt: DateTime!
  }

  type Message {
    id: ID!
    content: String!
    sender: User!
    receiver: User!
    createdAt: DateTime!
  }

  # ---------- Inputs ----------
  input CreatePostInput {
    content: String!
  }

  input UpdatePostInput {
    content: String!
  }

  input CreateCommentInput {
    postId: ID!
    content: String!
  }

  input UpdateCommentInput {
    content: String!
  }

  # ---------- Queries ----------
  type Query {
    "my profile"
    me: User!
    "profile of any user"
    user(id: ID!): User!
    "posts of the logged-in user"
    myPosts: [Post!]!
    "all posts, newest first (limit default 10 max 50, page default 1)"
    feed(limit: Int, page: Int): [Post!]!
    post(id: ID!): Post!
    postComments(postId: ID!): [Comment!]!
    comment(id: ID!): Comment!
    "chat history with another user, oldest to newest (limit default 50 max 100)"
    messages(withUserId: ID!, limit: Int, before: DateTime): [Message!]!
  }

  # ---------- Mutations ----------
  type Mutation {
    createPost(input: CreatePostInput!): Post!
    "owner only"
    updatePost(id: ID!, input: UpdatePostInput!): Post!
    "owner only"
    deletePost(id: ID!): Boolean!

    createComment(input: CreateCommentInput!): Comment!
    "comment owner only"
    updateComment(id: ID!, input: UpdateCommentInput!): Comment!
    "comment owner or post owner"
    deleteComment(id: ID!): Boolean!
  }
`;
