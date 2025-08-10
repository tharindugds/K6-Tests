import http from 'k6/http';
import {sleep} from 'k6';

export const options={
    stages:[
        {
            duration:'5m',
            target:200
        },
        {
            duration:'30m',
            target:200
        },
        {
            duration:'5m',
            target:0
        }
    ]
}

export default function(){
    http.get('https://quickpizza.grafana.com/');
    sleep(1);
}