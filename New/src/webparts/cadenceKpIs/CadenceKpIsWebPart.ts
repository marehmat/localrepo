/* eslint-disable @typescript-eslint/no-unused-vars */
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import type { IReadonlyTheme } from '@microsoft/sp-component-base';
import { escape } from '@microsoft/sp-lodash-subset';
import {
  SPHttpClient,
  SPHttpClientResponse
} from '@microsoft/sp-http';

import styles from './CadenceKpIsWebPart.module.scss';
import * as strings from 'CadenceKpIsWebPartStrings';
import { SPComponentLoader } from '@microsoft/sp-loader';
import { renderKPIs } from './kpis';
import './customCss';

export interface ICadenceKpIsWebPartProps {
  description: string;
}

export default class CadenceKpIsWebPart extends BaseClientSideWebPart<ICadenceKpIsWebPartProps> {

  private _isDarkTheme: boolean = false;
  private _environmentMessage: string = '';

  public render(): void {
    this.domElement.innerHTML = `
    <section class="${styles.cadenceKpIs} ${!!this.context.sdks.microsoftTeams ? styles.teams : ''}">
      <div class="${styles.welcome}">
      
        <main id="appDiv" class="KPI-app-container"></main>
      </div>
    </section>`;


    void this.getKPIData().then(data => {
      console.log(data);
      void renderKPIs(data);
    }).catch((error: any) => console.error("Error fetching school data:", error));

  }

  protected onInit(): Promise<void> {
    return this._getEnvironmentMessage().then(message => {
      this._environmentMessage = message;
    });
  }



  private _getEnvironmentMessage(): Promise<string> {
    if (!!this.context.sdks.microsoftTeams) { // running in Teams, office.com or Outlook
      return this.context.sdks.microsoftTeams.teamsJs.app.getContext()
        .then(context => {
          let environmentMessage: string = '';
          switch (context.app.host.name) {
            case 'Office': // running in Office
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOffice : strings.AppOfficeEnvironment;
              break;
            case 'Outlook': // running in Outlook
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOutlook : strings.AppOutlookEnvironment;
              break;
            case 'Teams': // running in Teams
            case 'TeamsModern':
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentTeams : strings.AppTeamsTabEnvironment;
              break;
            default:
              environmentMessage = strings.UnknownEnvironment;
          }

          return environmentMessage;
        });
    }

    return Promise.resolve(this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentSharePoint : strings.AppSharePointEnvironment);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) {
      return;
    }

    this._isDarkTheme = !!currentTheme.isInverted;
    const {
      semanticColors
    } = currentTheme;

    if (semanticColors) {
      this.domElement.style.setProperty('--bodyText', semanticColors.bodyText || null);
      this.domElement.style.setProperty('--link', semanticColors.link || null);
      this.domElement.style.setProperty('--linkHovered', semanticColors.linkHovered || null);
    }

  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }

private async getKPIData(){
  console.log("Fetching KPI data...");

  try {
    const response = await this.context.spHttpClient.get(
      `https://cadenceschools.sharepoint.com/sites/CI-HubApps/_api/web/lists/getbytitle('Cadence KPIs')/items?$top=2000`,
      SPHttpClient.configurations.v1
    );
    
    if (response.ok) {
      //const allData = await response.json();
      //console.log(allData); // Now you'll see the actual data
     // console.log(allData.value); // This will show your list items
      
    const data = await response.json();
    console.log("Fetched data:", data.value);
      return data.value.map((item: any) => ({
        id:item.Id, 
    name: item.Title, 
    value: item.Value, 
    sort: item.SortPosition, 
    span: item.Span,
    styling: JSON.parse(item.Styling.replace(/(\w+):/g, '"$1":').replace(/'/g, '"')),
    overwriteHTML: item.overwriteHTML       
  //schoolId: item.Title || item.Title,

      }));
    } else {
      console.error('Failed to fetch data:', response.statusText);
      console.log("Response status:", response.status);
      console.log("Response status:", response.status);
      return []; // Return empty array on error
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    console.log("Error details:", error);
    console.log("Error details:", error);
    return []; // Return empty array on error
  }

  }



}
