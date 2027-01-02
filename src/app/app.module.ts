import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AppRoutingModule } from './app-routing.module';
import { FacadeModule } from './facade/facade.module';
import { StorieeComponent } from './storiee/storiee.component';
import { AttendeeComponent } from './attendee/attendee.component';
import { App } from './app.component';
import { PresidentComponent } from './president/president.component';
import { DatepickerInlineCalendarComponent } from './inside/datepicker-inline-calendar/datepicker-inline-calendar.component';
import { AICommandHistoryListComponent } from './facade/aicommand-history-list/aicommand-history-list.component';
import { REPLComponent } from './facade/repl/repl.component';
import { SelfTestOnLaunchComponent } from './self-test-on-launch/self-test-on-launch.component';
import { MatTableModule } from '@angular/material/table';
import { LayoutpageComponent } from './layoutpage/layoutpage.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { LayoutstartpointComponent } from './layoutstartpoint/layoutstartpoint.component';
import { MXwidgetComponent } from './mxwidget/mxwidget.component';
import { BaseComponent } from './base/base.component';
import { NetComponent } from './net/net.component';
import { CartComponent } from './cart/cart.component';
import { GenomComponent } from './genom/genom.component';
import { NeuronComponent } from './neuron/neuron.component';
import { OrderComponent } from './order/order.component';
import { TicketComponent } from './ticket/ticket.component';
import { LedgerComponent } from './ledger/ledger.component';
import { IssueComponent } from './issue/issue.component';
import { SVGComponent } from './svg/svg.component';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
import { ProximityinfoComponent } from './proximityinfo/proximityinfo.component';
import { SignoutComponent } from './inside/signout/signout.component';
import { ChiefExecutiveOfficerComponent } from './chief-executive-officer/chief-executive-officer.component';
import { RolesComponent } from './roles/roles.component';
import { PlatformNavComponent } from './platform-nav/platform-nav.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MediaPlayerComponent } from './Media/media-player/media-player.component';
import { provideRouter } from '@angular/router';
import { RealityinfoComponent } from './realityinfo/realityinfo.component';
import { OverlayModule } from '@angular/cdk/overlay';
//import { routes} from './app-routing.module';
//import { provideHttpClient } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { ExecutionEnvStackComponent } from './execution-env/execution-env.stack';
import { AnimationElementComponent } from './Media/animation-element/animation-element.component';
@NgModule({
  declarations: [
    App,
    DatepickerInlineCalendarComponent,
    StorieeComponent,
    AttendeeComponent,
    AICommandHistoryListComponent,
    REPLComponent,
    OrderComponent,
    TicketComponent,
    LedgerComponent,
    SVGComponent,
    ProximityinfoComponent,
    ChiefExecutiveOfficerComponent,
    SignoutComponent,
    RolesComponent,
    PlatformNavComponent
  ],
  imports: [
    BrowserModule,
    FacadeModule,
    MatAutocompleteModule,
    AppRoutingModule,
    MatDatepickerModule,
    MatCardModule,
    MatIconModule,
    MatToolbarModule,
    MatTableModule,
    MatButtonModule,
    MatMenuModule,
    MatGridListModule,
    MatPaginatorModule,
    MatInputModule,
    MatBadgeModule,
    MatProgressBarModule,
    HttpClientModule,
    MatSidenavModule,
    MatListModule,
    OverlayModule,
    MediaPlayerComponent,
    LayoutstartpointComponent,
    SelfTestOnLaunchComponent,
    RealityinfoComponent,
    MatDialogModule,
    PresidentComponent,
      ExecutionEnvStackComponent,
          AnimationElementComponent
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideNativeDateAdapter(),
  ],
  bootstrap: [App],
})
export class AppModule {}
