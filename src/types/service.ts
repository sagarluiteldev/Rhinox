export interface ServiceDetail {
  copy: string
  details: string[]
  image: string
  price?: string
  timeline?: string
}

export type ServiceName = 'Web Design' | 'Product Design' | 'Logo Design'

export type ServicesMap = Record<ServiceName, ServiceDetail>
