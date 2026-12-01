export interface BlogPost {
  slug: string
  title: string
  subtitle: string
  readTime: string
  image: string
  categoryLabel: string
  dateLabel: string
  heroExcerpt: string
  detailImage: string
  sections: {
    heading: string
    paragraphs: string[]
  }[]
}
