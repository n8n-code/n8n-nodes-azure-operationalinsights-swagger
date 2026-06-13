import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureOperationalinsightsSwaggerApi implements ICredentialType {
        name = 'N8nDevAzureOperationalinsightsSwaggerApi';

        displayName = 'Azure Operationalinsights Swagger API';

        icon: Icon = { light: 'file:../nodes/AzureOperationalinsightsSwagger/azure-operationalinsights-swagger.png', dark: 'file:../nodes/AzureOperationalinsightsSwagger/azure-operationalinsights-swagger.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Operationalinsights Swagger API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
