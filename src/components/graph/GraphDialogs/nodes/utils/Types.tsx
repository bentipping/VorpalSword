export interface NodePropertyType {
    id: string,
    property: string,
    valueType: string,
    value: string
}

export interface NodePropertyProps {
    property: NodePropertyType,
    updateProperty: Function,
    updateValue: Function,
    deleteProperty: Function
}

export interface NodePropertyFactoryProps {
    property: NodePropertyType,
    updateValue: Function
}