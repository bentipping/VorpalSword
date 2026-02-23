import React from "react";
import BaseTextField from "../../../baseComponents/baseTextField";
import { NodePropertyFactoryProps } from "./utils/Types";
import BaseAutocomplete from "../../../baseComponents/BaseAutoComplete";

const NodePropertyFactory = (props: NodePropertyFactoryProps) => {
    switch (props.property.valueType) {
        case 'textField':
            return (
                <BaseTextField
                    id={props.property.id}
                    name={props.property.value}
                    setName={props.updateValue}
                    style={{ width: '100%' }}
                    label={'Property Value'}
                    key={props.property.id + 'tf'}
                    fullWidth
                />
            )
        case 'autoComplete':
            return (
                <BaseAutocomplete
                    id={props.property.id}
                    name={props.property.value}
                    setName={props.updateValue}
                    options={["Date of Birth", "Place of Birth", "Country of Residence"]} // TODO: Get the options for the props.property.property
                    label="Property Value"
                    style={{ width: '100%' }}
                    key={props.property.id + 'ac'}
                    fullWidth
                />
            )
        default:
            return <BaseTextField
                id={props.property.id}
                name={props.property.value}
                setName={props.updateValue}
                style={{ width: '100%' }}
                label={'Property Value'}
                key={props.property.id + 'tf'}
                fullWidth
            />
    }
}
export default NodePropertyFactory;