2026-12-13T16:41:30.0710941Z ==> Cloning from https://github.com/Tarushi6/newsnow
2026-12-13T16:41:30.893210478Z ==> Checking out commit 17d812a705d3add18a1b5d9d39727d5bfb280108 in branch main
2026-12-13T16:41:32.710754216Z #1 [internal] load build definition from Dockerfile
2026-12-13T16:41:32.710759625Z #1 transferring dockerfile: 749B done
2026-12-13T16:41:32.710761101Z #1 DONE 0.0s
2026-12-13T16:41:32.710762347Z 
2026-12-13T16:41:32.710764153Z #2 [internal] load metadata for docker.io/library/maven:3.9-eclipse-temurin-21
2026-12-13T16:41:33.883864417Z #2 ...
2026-12-13T16:41:33.883885287Z 
2026-12-13T16:41:33.88388757Z #3 [auth] library/eclipse-temurin:pull render-prod/docker-mirror-repository/library/eclipse-temurin:pull token for us-west1-docker.pkg.dev
2026-12-13T16:41:33.883889206Z #3 DONE 0.0s
2026-12-13T16:41:33.883890817Z 
2026-12-13T16:41:33.883892678Z #4 [auth] library/maven:pull render-prod/docker-mirror-repository/library/maven:pull token for us-west1-docker.pkg.dev
2026-12-13T16:41:33.883894053Z #4 DONE 0.0s
2026-12-13T16:41:34.03409367Z 
2026-12-13T16:41:34.034109604Z #5 [internal] load metadata for docker.io/library/eclipse-temurin:21-jre
2026-12-13T16:41:35.157050548Z #5 ...
2026-12-13T16:41:35.157065126Z 
2026-12-13T16:41:35.157068535Z #2 [internal] load metadata for docker.io/library/maven:3.9-eclipse-temurin-21
2026-12-13T16:41:35.157070051Z #2 DONE 2.6s
2026-12-13T16:41:35.307422575Z 
2026-12-13T16:41:35.307436043Z #5 [internal] load metadata for docker.io/library/eclipse-temurin:21-jre
2026-12-13T16:41:35.984848652Z #5 DONE 3.4s
2026-12-13T16:41:36.085018237Z 
2026-12-13T16:41:36.085025172Z #6 [internal] load .dockerignore
2026-12-13T16:41:36.085027061Z #6 transferring context: 114B done
2026-12-13T16:41:36.085028646Z #6 DONE 0.0s
2026-12-13T16:41:36.085029906Z 
2026-12-13T16:41:36.085031652Z #7 [build 1/6] FROM docker.io/library/maven:3.9-eclipse-temurin-21@sha256:99e61abcff91a9b1333463bd8451fb18495d6eba9250ac66a338b518f8278320
2026-12-13T16:41:36.08503321Z #7 resolve docker.io/library/maven:3.9-eclipse-temurin-21@sha256:99e61abcff91a9b1333463bd8451fb18495d6eba9250ac66a338b518f8278320 done
2026-12-13T16:41:36.085034729Z #7 DONE 0.0s
2026-12-13T16:41:36.085035861Z 
2026-12-13T16:41:36.085037241Z #8 [stage-1 1/4] FROM docker.io/library/eclipse-temurin:21-jre@sha256:29a28010cbba870b62ada5c495c258393aef8476c9ba886059de4901024bbd6b
2026-12-13T16:41:36.085038879Z #8 resolve docker.io/library/eclipse-temurin:21-jre@sha256:29a28010cbba870b62ada5c495c258393aef8476c9ba886059de4901024bbd6b done
2026-12-13T16:41:36.085040177Z #8 DONE 0.0s
2026-12-13T16:41:36.085041277Z 
2026-12-13T16:41:36.085042494Z #9 importing cache manifest
2026-12-13T16:41:36.085044014Z #9 inferred cache manifest type: application/vnd.oci.image.manifest.v1+json done
2026-12-13T16:41:36.085045299Z #9 DONE 0.1s
2026-12-13T16:41:36.085046432Z 
2026-12-13T16:41:36.085047774Z #10 [internal] load build context
2026-12-13T16:41:36.186187521Z #10 transferring context: 99.00kB done
2026-12-13T16:41:36.186194736Z #10 DONE 0.0s
2026-12-13T16:41:36.186196054Z 
2026-12-13T16:41:36.186197684Z #11 [stage-1 3/4] WORKDIR /app
2026-12-13T16:41:36.186199135Z #11 CACHED
2026-12-13T16:41:36.186200331Z 
2026-12-13T16:41:36.186206186Z #12 [stage-1 2/4] RUN apt-get update     && apt-get install -y --no-install-recommends curl     && rm -rf /var/lib/apt/lists/*     && groupadd --system app     && useradd --system --gid app --home /app app     && mkdir -p /app /data/uploads     && chown -R app:app /app /data
2026-12-13T16:41:36.186215155Z #12 CACHED
2026-12-13T16:41:36.186216524Z 
2026-12-13T16:41:36.186217873Z #13 [build 2/6] WORKDIR /build
2026-12-13T16:41:36.186219185Z #13 CACHED
2026-12-13T16:41:36.186220296Z 
2026-12-13T16:41:36.18622194Z #14 [build 6/6] RUN mvn -q -B -DskipTests package
2026-12-13T16:41:36.18622327Z #14 CACHED
2026-12-13T16:41:36.186224399Z 
2026-12-13T16:41:36.186225656Z #15 [build 3/6] COPY pom.xml .
2026-12-13T16:41:36.186226943Z #15 CACHED
2026-12-13T16:41:36.186228092Z 
2026-12-13T16:41:36.186229375Z #16 [build 5/6] COPY src ./src
2026-12-13T16:41:36.186230666Z #16 CACHED
2026-12-13T16:41:36.186231829Z 
2026-12-13T16:41:36.186233179Z #17 [build 4/6] RUN mvn -q -B dependency:go-offline || true
2026-12-13T16:41:36.186234406Z #17 CACHED
2026-12-13T16:41:36.186235499Z 
2026-12-13T16:41:36.186236833Z #18 [stage-1 4/4] COPY --from=build /build/target/*.jar app.jar
2026-12-13T16:41:36.186238121Z #18 CACHED
2026-12-13T16:41:36.186239247Z 
2026-12-13T16:41:36.186240513Z #19 exporting cache to registry
2026-12-13T16:41:36.186242171Z #19 sending cache export
2026-12-13T16:41:36.288776839Z #19 ...
2026-12-13T16:41:36.288787388Z 
2026-12-13T16:41:36.288789351Z #20 exporting to image
2026-12-13T16:41:36.288794839Z #20 exporting layers done
2026-12-13T16:41:36.288796296Z #20 pushing layers 0.1s done
2026-12-13T16:41:36.28879761Z #20 DONE 0.2s
2026-12-13T16:41:36.288799379Z 
2026-12-13T16:41:36.28880082Z #19 exporting cache to registry
2026-12-13T16:41:36.488119112Z #19 sending cache export 0.4s done
2026-12-13T16:41:36.488133108Z #19 DONE 0.4s
2026-12-13T16:41:38.601152416Z ==> Deploying...
2026-12-13T16:41:38.856330117Z ==> Setting WEB_CONCURRENCY=1 by default, based on available CPUs in the instance
2026-12-13T16:41:55.549072682Z 
2026-12-13T16:41:55.549122434Z   .   ____          _            __ _ _
2026-12-13T16:41:55.549130014Z  /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
2026-12-13T16:41:55.549156594Z ( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
2026-12-13T16:41:55.549160235Z  \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
2026-12-13T16:41:55.549163344Z   '  |____| .__|_| |_|_| |_\__, | / / / /
2026-12-13T16:41:55.549166984Z  =========|_|==============|___/=/_/_/_/
2026-12-13T16:41:55.549170605Z 
2026-12-13T16:41:55.549325308Z  :: Spring Boot ::                (v4.2.0)
2026-12-13T16:41:55.549331159Z 
2026-12-13T16:41:56.445715141Z 2026-12-13T16:41:56.443Z  INFO 1 --- [           main] com.newsapp.backend.BackendApplication   : Starting BackendApplication v0.0.1-SNAPSHOT using Java 21.0.13.1 with PID 1 (/app/app.jar started by app in /app)
2026-12-13T16:41:56.446959931Z 2026-12-13T16:41:56.446Z  INFO 1 --- [           main] com.newsapp.backend.BackendApplication   : No active profile set, falling back to 1 default profile: "default"
2026-12-13T16:42:13.147724101Z 2026-12-13T16:42:13.147Z  INFO 1 --- [           main] .s.d.r.c.RepositoryConfigurationDelegate : Multiple Spring Data modules found, entering strict repository configuration mode
2026-12-13T16:42:13.148782687Z 2026-12-13T16:42:13.148Z  INFO 1 --- [           main] .s.d.r.c.RepositoryConfigurationDelegate : Bootstrapping Spring Data JPA repositories in DEFAULT mode.
2026-12-13T16:42:15.24375623Z 2026-12-13T16:42:15.243Z  INFO 1 --- [           main] .s.d.r.c.RepositoryConfigurationDelegate : Finished Spring Data repository scanning in 1994 ms. Found 8 JPA repository interfaces.
2026-12-13T16:42:16.345535311Z 2026-12-13T16:42:16.345Z  INFO 1 --- [           main] .s.d.r.c.RepositoryConfigurationDelegate : Multiple Spring Data modules found, entering strict repository configuration mode
2026-12-13T16:42:16.441413857Z 2026-12-13T16:42:16.441Z  INFO 1 --- [           main] .s.d.r.c.RepositoryConfigurationDelegate : Bootstrapping Spring Data Redis repositories in DEFAULT mode.
2026-12-13T16:42:16.643799273Z 2026-12-13T16:42:16.643Z  INFO 1 --- [           main] .RepositoryConfigurationExtensionSupport : Spring Data Redis - Could not safely identify store assignment for repository candidate interface com.newsapp.backend.repository.ArticleRepository; If you want this repository to be a Redis repository, consider annotating your entities with one of these annotations: org.springframework.data.redis.core.RedisHash (preferred), or consider extending one of the following types with your repository: org.springframework.data.keyvalue.repository.KeyValueRepository
2026-12-13T16:42:16.643924756Z 2026-12-13T16:42:16.643Z  INFO 1 --- [           main] .RepositoryConfigurationExtensionSupport : Spring Data Redis - Could not safely identify store assignment for repository candidate interface com.newsapp.backend.repository.BreakingRepository; If you want this repository to be a Redis repository, consider annotating your entities with one of these annotations: org.springframework.data.redis.core.RedisHash (preferred), or consider extending one of the following types with your repository: org.springframework.data.keyvalue.repository.KeyValueRepository
2026-12-13T16:42:16.644218403Z 2026-12-13T16:42:16.644Z  INFO 1 --- [           main] .RepositoryConfigurationExtensionSupport : Spring Data Redis - Could not safely identify store assignment for repository candidate interface com.newsapp.backend.repository.CategoryRepository; If you want this repository to be a Redis repository, consider annotating your entities with one of these annotations: org.springframework.data.redis.core.RedisHash (preferred), or consider extending one of the following types with your repository: org.springframework.data.keyvalue.repository.KeyValueRepository
2026-12-13T16:42:16.644406937Z 2026-12-13T16:42:16.644Z  INFO 1 --- [           main] .RepositoryConfigurationExtensionSupport : Spring Data Redis - Could not safely identify store assignment for repository candidate interface com.newsapp.backend.repository.CommentRepository; If you want this repository to be a Redis repository, consider annotating your entities with one of these annotations: org.springframework.data.redis.core.RedisHash (preferred), or consider extending one of the following types with your repository: org.springframework.data.keyvalue.repository.KeyValueRepository
2026-12-13T16:42:16.644536341Z 2026-12-13T16:42:16.644Z  INFO 1 --- [           main] .RepositoryConfigurationExtensionSupport : Spring Data Redis - Could not safely identify store assignment for repository candidate interface com.newsapp.backend.repository.LocalRepository; If you want this repository to be a Redis repository, consider annotating your entities with one of these annotations: org.springframework.data.redis.core.RedisHash (preferred), or consider extending one of the following types with your repository: org.springframework.data.keyvalue.repository.KeyValueRepository
2026-12-13T16:42:16.644657823Z 2026-12-13T16:42:16.644Z  INFO 1 --- [           main] .RepositoryConfigurationExtensionSupport : Spring Data Redis - Could not safely identify store assignment for repository candidate interface com.newsapp.backend.repository.SeoRepository; If you want this repository to be a Redis repository, consider annotating your entities with one of these annotations: org.springframework.data.redis.core.RedisHash (preferred), or consider extending one of the following types with your repository: org.springframework.data.keyvalue.repository.KeyValueRepository
2026-12-13T16:42:16.644836177Z 2026-12-13T16:42:16.644Z  INFO 1 --- [           main] .RepositoryConfigurationExtensionSupport : Spring Data Redis - Could not safely identify store assignment for repository candidate interface com.newsapp.backend.repository.UserRepository; If you want this repository to be a Redis repository, consider annotating your entities with one of these annotations: org.springframework.data.redis.core.RedisHash (preferred), or consider extending one of the following types with your repository: org.springframework.data.keyvalue.repository.KeyValueRepository
2026-12-13T16:42:16.645058323Z 2026-12-13T16:42:16.644Z  INFO 1 --- [           main] .RepositoryConfigurationExtensionSupport : Spring Data Redis - Could not safely identify store assignment for repository candidate interface com.newsapp.backend.repository.ViewRepository; If you want this repository to be a Redis repository, consider annotating your entities with one of these annotations: org.springframework.data.redis.core.RedisHash (preferred), or consider extending one of the following types with your repository: org.springframework.data.keyvalue.repository.KeyValueRepository
2026-12-13T16:42:16.645190616Z 2026-12-13T16:42:16.645Z  INFO 1 --- [           main] .s.d.r.c.RepositoryConfigurationDelegate : Finished Spring Data repository scanning in 99 ms. Found 0 Redis repository interfaces.
2026-12-13T16:42:30.444034562Z 2026-12-13T16:42:30.443Z  INFO 1 --- [           main] o.s.boot.tomcat.TomcatWebServer          : Tomcat initialized with port 8080 (http)
2026-12-13T16:42:30.643805916Z 2026-12-13T16:42:30.643Z  INFO 1 --- [           main] o.apache.catalina.core.StandardService   : Starting service [Tomcat]
2026-12-13T16:42:30.643923459Z 2026-12-13T16:42:30.643Z  INFO 1 --- [           main] o.apache.catalina.core.StandardEngine    : Starting Servlet engine: [Apache Tomcat/11.0.27]
2026-12-13T16:42:31.545919219Z 2026-12-13T16:42:31.545Z  INFO 1 --- [           main] b.w.c.s.WebApplicationContextInitializer : Root WebApplicationContext: initialization completed in 34400 ms
2026-12-13T16:42:42.470065887Z ==> No open ports detected, continuing to scan...
2026-12-13T16:42:42.840903548Z ==> Docs on specifying a port: https://render.com/docs/web-services#port-binding
2026-12-13T16:42:45.345283913Z 2026-12-13T16:42:45.344Z  INFO 1 --- [           main] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Starting...
2026-12-13T16:42:47.166985339Z 2026-12-13T16:42:47.165Z  WARN 1 --- [           main] ConfigServletWebServerApplicationContext : Exception encountered during context initialization - cancelling refresh attempt: org.springframework.beans.factory.BeanCreationException: Error creating bean with name 'entityManagerFactory' defined in class path resource [org/springframework/boot/hibernate/autoconfigure/HibernateJpaConfiguration.class]: Failed to initialize dependency 'flywayInitializer' of LoadTimeWeaverAware bean 'entityManagerFactory': Error creating bean with name 'flywayInitializer' defined in class path resource [org/springframework/boot/flyway/autoconfigure/FlywayAutoConfiguration$FlywayConfiguration.class]: Unable to obtain connection from database: Connection to 127.0.0.1:5433 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.
2026-12-13T16:42:47.167098871Z --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
2026-12-13T16:42:47.167103611Z SQL State  : 08001
2026-12-13T16:42:47.167106802Z Error Code : 0
2026-12-13T16:42:47.167110762Z Message    : Connection to 127.0.0.1:5433 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.
2026-12-13T16:42:47.167113382Z 
2026-12-13T16:42:47.360664177Z 2026-12-13T16:42:47.359Z  INFO 1 --- [           main] o.apache.catalina.core.StandardService   : Stopping service [Tomcat]
2026-12-13T16:42:47.741668101Z 2026-12-13T16:42:47.741Z  INFO 1 --- [           main] .s.b.a.l.ConditionEvaluationReportLogger : 
2026-12-13T16:42:47.741684821Z 
2026-12-13T16:42:47.741689981Z Error starting ApplicationContext. To display the condition evaluation report re-run your application with 'debug' enabled.
2026-12-13T16:42:48.044197496Z 2026-12-13T16:42:47.942Z ERROR 1 --- [           main] o.s.boot.SpringApplication               : Application run failed
2026-12-13T16:42:48.044219986Z 
2026-12-13T16:42:48.044226947Z org.springframework.beans.factory.BeanCreationException: Error creating bean with name 'entityManagerFactory' defined in class path resource [org/springframework/boot/hibernate/autoconfigure/HibernateJpaConfiguration.class]: Failed to initialize dependency 'flywayInitializer' of LoadTimeWeaverAware bean 'entityManagerFactory': Error creating bean with name 'flywayInitializer' defined in class path resource [org/springframework/boot/flyway/autoconfigure/FlywayAutoConfiguration$FlywayConfiguration.class]: Unable to obtain connection from database: Connection to 127.0.0.1:5433 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.
2026-12-13T16:42:48.044234657Z --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
2026-12-13T16:42:48.044238647Z SQL State  : 08001
2026-12-13T16:42:48.044241927Z Error Code : 0
2026-12-13T16:42:48.044247267Z Message    : Connection to 127.0.0.1:5433 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.
2026-12-13T16:42:48.044249677Z 
2026-12-13T16:42:48.044253297Z 	at org.springframework.beans.factory.support.AbstractBeanFactory.doGetBean(AbstractBeanFactory.java:335) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.044256197Z 	at org.springframework.beans.factory.support.AbstractBeanFactory.getBean(AbstractBeanFactory.java:203) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.044263347Z 	at org.springframework.context.support.AbstractApplicationContext.finishBeanFactoryInitialization(AbstractApplicationContext.java:978) ~[spring-context-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.044277088Z 	at org.springframework.context.support.AbstractApplicationContext.refresh(AbstractApplicationContext.java:622) ~[spring-context-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.044292038Z 	at org.springframework.boot.web.server.servlet.context.ServletWebServerApplicationContext.refresh(ServletWebServerApplicationContext.java:131) ~[spring-boot-web-server-4.2.0.jar!/:4.2.0]
2026-12-13T16:42:48.044295188Z 	at org.springframework.boot.SpringApplication.refresh(SpringApplication.java:742) ~[spring-boot-4.2.0.jar!/:4.2.0]
2026-12-13T16:42:48.044298038Z 	at org.springframework.boot.SpringApplication.refreshContext(SpringApplication.java:431) ~[spring-boot-4.2.0.jar!/:4.2.0]
2026-12-13T16:42:48.044301728Z 	at org.springframework.boot.SpringApplication.run(SpringApplication.java:309) ~[spring-boot-4.2.0.jar!/:4.2.0]
2026-12-13T16:42:48.044304428Z 	at org.springframework.boot.SpringApplication.run(SpringApplication.java:1354) ~[spring-boot-4.2.0.jar!/:4.2.0]
2026-12-13T16:42:48.044307158Z 	at org.springframework.boot.SpringApplication.run(SpringApplication.java:1343) ~[spring-boot-4.2.0.jar!/:4.2.0]
2026-12-13T16:42:48.044312718Z 	at com.newsapp.backend.BackendApplication.main(BackendApplication.java:16) ~[!/:0.0.1-SNAPSHOT]
2026-12-13T16:42:48.044315359Z 	at java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(Unknown Source) ~[na:na]
2026-12-13T16:42:48.044319229Z 	at java.base/java.lang.reflect.Method.invoke(Unknown Source) ~[na:na]
2026-12-13T16:42:48.044321849Z 	at org.springframework.boot.loader.launch.Launcher.launch(Launcher.java:94) ~[app.jar:0.0.1-SNAPSHOT]
2026-12-13T16:42:48.044324509Z 	at org.springframework.boot.loader.launch.Launcher.launch(Launcher.java:52) ~[app.jar:0.0.1-SNAPSHOT]
2026-12-13T16:42:48.044327379Z 	at org.springframework.boot.loader.launch.JarLauncher.main(JarLauncher.java:28) ~[app.jar:0.0.1-SNAPSHOT]
2026-12-13T16:42:48.044332109Z Caused by: org.springframework.beans.factory.BeanCreationException: Error creating bean with name 'flywayInitializer' defined in class path resource [org/springframework/boot/flyway/autoconfigure/FlywayAutoConfiguration$FlywayConfiguration.class]: Unable to obtain connection from database: Connection to 127.0.0.1:5433 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.
2026-12-13T16:42:48.044335879Z --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
2026-12-13T16:42:48.044338699Z SQL State  : 08001
2026-12-13T16:42:48.044341339Z Error Code : 0
2026-12-13T16:42:48.044344239Z Message    : Connection to 127.0.0.1:5433 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.
2026-12-13T16:42:48.044346709Z 
2026-12-13T16:42:48.044353999Z 	at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.initializeBean(AbstractAutowireCapableBeanFactory.java:1828) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.04435718Z 	at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.doCreateBean(AbstractAutowireCapableBeanFactory.java:601) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.04435992Z 	at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.createBean(AbstractAutowireCapableBeanFactory.java:523) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.04436254Z 	at org.springframework.beans.factory.support.AbstractBeanFactory.lambda$doGetBean$0(AbstractBeanFactory.java:346) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.04436514Z 	at org.springframework.beans.factory.support.DefaultSingletonBeanRegistry.getSingleton(DefaultSingletonBeanRegistry.java:371) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.04436816Z 	at org.springframework.beans.factory.support.AbstractBeanFactory.doGetBean(AbstractBeanFactory.java:344) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.04437593Z 	at org.springframework.beans.factory.support.AbstractBeanFactory.getBean(AbstractBeanFactory.java:198) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.04437908Z 	at org.springframework.beans.factory.support.AbstractBeanFactory.doGetBean(AbstractBeanFactory.java:322) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.04438227Z 	... 15 common frames omitted
2026-12-13T16:42:48.04438568Z Caused by: org.flywaydb.core.internal.exception.sqlExceptions.FlywaySqlUnableToConnectToDbException: Unable to obtain connection from database: Connection to 127.0.0.1:5433 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.
2026-12-13T16:42:48.04438844Z --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
2026-12-13T16:42:48.04439122Z SQL State  : 08001
2026-12-13T16:42:48.044396211Z Error Code : 0
2026-12-13T16:42:48.044399411Z Message    : Connection to 127.0.0.1:5433 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.
2026-12-13T16:42:48.044402331Z 
2026-12-13T16:42:48.044405251Z 	at org.flywaydb.core.internal.jdbc.JdbcUtils.openConnection(JdbcUtils.java:77) ~[flyway-core-12.11.0.jar!/:na]
2026-12-13T16:42:48.044408381Z 	at org.flywaydb.core.internal.jdbc.JdbcConnectionFactory.<init>(JdbcConnectionFactory.java:78) ~[flyway-core-12.11.0.jar!/:na]
2026-12-13T16:42:48.044411051Z 	at org.flywaydb.core.FlywayExecutor.init(FlywayExecutor.java:280) ~[flyway-core-12.11.0.jar!/:na]
2026-12-13T16:42:48.044414081Z 	at org.flywaydb.core.FlywayExecutor.execute(FlywayExecutor.java:124) ~[flyway-core-12.11.0.jar!/:na]
2026-12-13T16:42:48.044416941Z 	at org.flywaydb.core.Flyway.migrate(Flyway.java:178) ~[flyway-core-12.11.0.jar!/:na]
2026-12-13T16:42:48.044419711Z 	at org.springframework.boot.flyway.autoconfigure.FlywayMigrationInitializer.afterPropertiesSet(FlywayMigrationInitializer.java:55) ~[spring-boot-flyway-4.2.0.jar!/:4.2.0]
2026-12-13T16:42:48.044422881Z 	at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.invokeInitMethods(AbstractAutowireCapableBeanFactory.java:1875) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.044425621Z 	at org.springframework.beans.factory.support.AbstractAutowireCapableBeanFactory.initializeBean(AbstractAutowireCapableBeanFactory.java:1824) ~[spring-beans-7.1.0.jar!/:7.1.0]
2026-12-13T16:42:48.044428591Z 	... 22 common frames omitted
2026-12-13T16:42:48.044431261Z Caused by: org.postgresql.util.PSQLException: Connection to 127.0.0.1:5433 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.
2026-12-13T16:42:48.044434501Z 	at org.postgresql.core.v3.ConnectionFactoryImpl.openConnectionImpl(ConnectionFactoryImpl.java:427) ~[postgresql-42.7.14.jar!/:42.7.14]
2026-12-13T16:42:48.044437381Z 	at org.postgresql.core.ConnectionFactory.openConnection(ConnectionFactory.java:52) ~[postgresql-42.7.14.jar!/:42.7.14]
2026-12-13T16:42:48.044440212Z 	at org.postgresql.jdbc.PgConnection.<init>(PgConnection.java:295) ~[postgresql-42.7.14.jar!/:42.7.14]
2026-12-13T16:42:48.044442892Z 	at org.postgresql.Driver.makeConnection(Driver.java:437) ~[postgresql-42.7.14.jar!/:42.7.14]
2026-12-13T16:42:48.044445792Z 	at org.postgresql.Driver.connect(Driver.java:305) ~[postgresql-42.7.14.jar!/:42.7.14]
2026-12-13T16:42:48.044448532Z 	at com.zaxxer.hikari.util.DriverDataSource.getConnection(DriverDataSource.java:144) ~[HikariCP-7.1.0.jar!/:na]
2026-12-13T16:42:48.044451002Z 	at com.zaxxer.hikari.pool.PoolBase.newConnection(PoolBase.java:373) ~[HikariCP-7.1.0.jar!/:na]
2026-12-13T16:42:48.044453402Z 	at com.zaxxer.hikari.pool.PoolBase.newPoolEntry(PoolBase.java:210) ~[HikariCP-7.1.0.jar!/:na]
2026-12-13T16:42:48.044463322Z 	at com.zaxxer.hikari.pool.HikariPool.createPoolEntry(HikariPool.java:488) ~[HikariCP-7.1.0.jar!/:na]
2026-12-13T16:42:48.044466472Z 	at com.zaxxer.hikari.pool.HikariPool.checkFailFast(HikariPool.java:576) ~[HikariCP-7.1.0.jar!/:na]
2026-12-13T16:42:48.044469282Z 	at com.zaxxer.hikari.pool.HikariPool.<init>(HikariPool.java:97) ~[HikariCP-7.1.0.jar!/:na]
2026-12-13T16:42:48.044472372Z 	at com.zaxxer.hikari.HikariDataSource.getConnection(HikariDataSource.java:111) ~[HikariCP-7.1.0.jar!/:na]
2026-12-13T16:42:48.044475122Z 	at org.flywaydb.core.internal.jdbc.JdbcUtils.openConnection(JdbcUtils.java:72) ~[flyway-core-12.11.0.jar!/:na]
2026-12-13T16:42:48.044477582Z 	... 29 common frames omitted
2026-12-13T16:42:48.044480173Z Caused by: java.net.ConnectException: Connection refused (connect failed)
2026-12-13T16:42:48.044483373Z 	at java.base/sun.nio.ch.Net.pollConnect(Native Method) ~[na:na]
2026-12-13T16:42:48.044485983Z 	at java.base/sun.nio.ch.Net.pollConnectNow(Unknown Source) ~[na:na]
2026-12-13T16:42:48.044488373Z 	at java.base/sun.nio.ch.NioSocketImpl.timedFinishConnect(Unknown Source) ~[na:na]
2026-12-13T16:42:48.044490903Z 	at java.base/sun.nio.ch.NioSocketImpl.connect(Unknown Source) ~[na:na]
2026-12-13T16:42:48.044493563Z 	at java.base/java.net.SocksSocketImpl.connect(Unknown Source) ~[na:na]
2026-12-13T16:42:48.044496203Z 	at java.base/java.net.Socket.connect(Unknown Source) ~[na:na]
2026-12-13T16:42:48.044498963Z 	at org.postgresql.core.PGStream.createSocket(PGStream.java:270) ~[postgresql-42.7.14.jar!/:42.7.14]
2026-12-13T16:42:48.044501783Z 	at org.postgresql.core.PGStream.<init>(PGStream.java:131) ~[postgresql-42.7.14.jar!/:42.7.14]
2026-12-13T16:42:48.044504703Z 	at org.postgresql.core.v3.ConnectionFactoryImpl.tryConnect(ConnectionFactoryImpl.java:221) ~[postgresql-42.7.14.jar!/:42.7.14]
2026-12-13T16:42:48.044507873Z 	at org.postgresql.core.v3.ConnectionFactoryImpl.openConnectionImpl(ConnectionFactoryImpl.java:367) ~[postgresql-42.7.14.jar!/:42.7.14]
2026-12-13T16:42:48.044510673Z 	... 41 common frames omitted
2026-12-13T16:42:48.044513303Z 
2026-12-13T16:42:49.813881329Z ==> Exited with status 1
2026-12-13T16:42:49.818289779Z ==> Common ways to troubleshoot your deploy: https://render.com/docs/troubleshooting-deploys
2026-12-13T16:42:49.917269629Z ==> Instance srv-dcfchv0m7kps73duvneg-gcvpf restarted
2026-12-13T16:43:01.398475923Z 
2026-12-13T16:43:01.398537854Z   .   ____          _            __ _ _
2026-12-13T16:43:01.398544424Z  /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
2026-12-13T16:43:01.398547354Z ( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
2026-12-13T16:43:01.398550435Z  \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
2026-12-13T16:43:01.398553635Z   '  |____| .__|_| |_|_| |_\__, | / / / /
2026-12-13T16:43:01.398556535Z  =========|_|==============|___/=/_/_/_/
2026-12-13T16:43:01.398559355Z 
2026-12-13T16:43:01.398727049Z  :: Spring Boot ::                (v4.2.0)
2026-12-13T16:43:01.398733369Z 
2026-12-13T16:43:02.39302108Z 2026-12-13T16:43:02.295Z  INFO 1 --- [           main] com.newsapp.backend.BackendApplication   : Starting BackendApplication v0.0.1-SNAPSHOT using Java 21.0.13.1 with PID 1 (/app/app.jar started by app in /app)
2026-12-13T16:43:02.394470054Z 2026-12-13T16:43:02.394Z  INFO 1 --- [           main] com.newsapp.backend.BackendApplication   : No active profile set, falling back to 1 default profile: "default"