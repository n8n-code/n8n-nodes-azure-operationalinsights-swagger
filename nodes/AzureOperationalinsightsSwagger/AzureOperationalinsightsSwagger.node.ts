import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureOperationalinsightsSwagger implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Operationalinsights Swagger',
                name: 'N8nDevAzureOperationalinsightsSwagger',
                icon: { light: 'file:./azure-operationalinsights-swagger.png', dark: 'file:./azure-operationalinsights-swagger.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API exposes Azure Log Analytics query capabilities.',
                defaults: { name: 'Azure Operationalinsights Swagger' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureOperationalinsightsSwaggerApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
